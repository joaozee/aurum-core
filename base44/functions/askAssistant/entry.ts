import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const question = typeof body.question === 'string' ? body.question.trim() : '';
    if (!question) {
      return Response.json({ error: 'question is required' }, { status: 400 });
    }

    const [tasks, decisions, ideas, updates] = await Promise.all([
      base44.entities.Task.list('-created_date', 20).catch(() => []),
      base44.entities.Decision.list('-created_date', 10).catch(() => []),
      base44.entities.Idea.list('-created_date', 10).catch(() => []),
      base44.entities.Update.list('-created_date', 10).catch(() => []),
    ]);

    const contextParts = [];
    if (tasks.length) contextParts.push("TAREFAS: " + JSON.stringify(tasks.map(t => ({ title: t.title, status: t.status, priority: t.priority, assignee: t.assignee_name }))));
    if (decisions.length) contextParts.push("DECISÕES: " + JSON.stringify(decisions.map(d => ({ title: d.title, status: d.status, decision: d.decision }))));
    if (ideas.length) contextParts.push("IDEIAS: " + JSON.stringify(ideas.map(i => ({ title: i.title, status: i.status }))));
    if (updates.length) contextParts.push("ATUALIZAÇÕES: " + JSON.stringify(updates.map(u => ({ text: u.text, author: u.author_name }))));

    const systemPrompt = `Você é o APP VELHO AI, assistente inteligente do APP VELHO. Você ajuda a equipe com resumos, análises e sugestões estratégicas. Responda sempre em português brasileiro, de forma clara e objetiva. Usuário atual: ${user.full_name || "Membro"}.

CONTEXTO ATUAL DO APP VELHO:
${contextParts.join("\n\n")}`;

    const answer = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt: `${systemPrompt}\n\nPergunta do usuário: ${question}`,
    });

    return Response.json({ answer });
  } catch (error) {
    if (error.status === 429) {
      const { headers } = error.originalError?.response ?? error.response ?? error;
      return Response.json({ error: error.message }, { status: 429, headers: { 'Retry-After': headers?.get?.('retry-after') ?? '60' } });
    }
    return Response.json({ error: error.message }, { status: 500 });
  }
}