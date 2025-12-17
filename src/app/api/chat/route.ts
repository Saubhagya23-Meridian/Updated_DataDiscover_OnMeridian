import { HumanMessage, AIMessage } from "@langchain/core/messages";
import { AzureChatOpenAI } from "@langchain/openai";
import { StateGraph, END } from "@langchain/langgraph";
import { SqlToolkit } from "@langchain/community/agents/toolkits/sql";
import { AppDataSource } from "@/lib/db";
import { SqlDatabase } from "@langchain/community/sql_db";

const llm = new AzureChatOpenAI({
  azureOpenAIApiKey: process.env.AZURE_OPENAI_API_KEY,
  azureOpenAIApiVersion: process.env.AZURE_OPENAI_API_VERSION,
  azureOpenAIApiInstanceName: "openai-production001",
  azureOpenAIApiDeploymentName: process.env.AZURE_OPENAI_DEPLOYMENT_NAME,
});

const db = new SqlDatabase(AppDataSource);
const toolkit = new SqlToolkit(db, llm);
const tools = toolkit.getTools();

const agentState = {
  messages: { value: (x: any[], y: any[]) => x.concat(y), default: () => [] },
};

const workflow = new StateGraph({
  channels: agentState,
});

workflow.addNode("agent", async (state) => {
  const { messages } = state;
  const result = await llm.invoke(messages, {
    tools: tools,
  });

  if (!result.tool_calls || result.tool_calls.length === 0) {
    return { messages: [result] };
  }

  return {
    messages: [result],
  };
});

workflow.addNode("tools", async (state) => {
  const { messages } = state;
  const lastMessage = messages[messages.length - 1];
  const toolCalls = lastMessage.tool_calls;

  const toolOutputs = await Promise.all(
    toolCalls.map(async (call: any) => {
      const tool = tools.find((tool) => tool.name === call.name);
      if (!tool) {
        throw new Error(`Tool ${call.name} not found`);
      }
      const output = await tool.invoke(call.args);
      return {
        tool_call_id: call.id,
        output: output,
      };
    })
  );

  const toolMessages = toolOutputs.map((output) => ({
    type: "tool",
    ...output,
  }));

  return { messages: toolMessages };
});

workflow.setEntryPoint("agent");

workflow.addConditionalEdges("agent", (state) => {
  const { messages } = state;
  const lastMessage = messages[messages.length - 1];

  if (!lastMessage.tool_calls || lastMessage.tool_calls.length === 0) {
    return END;
  }

  return "tools";
});

workflow.addEdge("tools", "agent");

const app = workflow.compile();

export async function POST(req: Request) {
  const { message } = await req.json();
  const response = await app.invoke({ messages: [new HumanMessage(message)] });
  return new Response(JSON.stringify(response.messages.slice(-1)[0].content));
}
