const origin = 'https://murali3007.github.io';
const recipient = 'murali.kathirmani@gmail.com';
const reasons = ['Employment opportunity', 'Professional collaboration', 'Community engagement', 'Portfolio feedback', 'Collaboration', 'Work opportunity', 'Building community', 'Other'];

export default {
  async fetch(request, env, files) {
    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
    };
    const respond = status => new Response(null, {status, headers});
    const path = new URL(request.url).pathname;
    if (path !== '/contact' && path !== '/download') return respond(404);
    if (request.headers.get('Origin') !== origin) return respond(403);
    if (request.method === 'OPTIONS') return respond(204);
    if (request.method !== 'POST') return respond(405);
    if (request.headers.get('Content-Type') !== 'application/json') return respond(415);
    if (path === '/contact' && (!env.RESEND_API_KEY || !env.RESEND_FROM)) return respond(503);
    if (Number(request.headers.get('Content-Length')) > 8192) return respond(413);
    const ip = request.headers.get('CF-Connecting-IP');
    if (!ip || !(await env.CONTACT_LIMIT.limit({key: path + ':' + ip})).success) return respond(429);

    let data;
    try {
      const reader = request.body.getReader();
      const decoder = new TextDecoder();
      let size = 0, text = '';
      while (true) {
        const {done, value} = await reader.read();
        if (done) break;
        size += value.length;
        if (size > 8192) return respond(413);
        text += decoder.decode(value, {stream: true});
      }
      data = JSON.parse(text + decoder.decode());
    } catch {
      return respond(400);
    }
    if (!data || typeof data !== 'object') return respond(400);
    if (path === '/download') {
      const {file, email, reason} = data;
      if (file !== 'whitepaper' ||
          typeof reason !== 'string' || !reason.trim() || reason.length > 300 ||
          typeof email !== 'string' || email.length > 254 ||
          !/^[a-z0-9_%+'-]+(?:\.[a-z0-9_%+'-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(email) ||
          email.indexOf('@') > 64) return respond(400);
      const filename = 'consensus-mechanisms.pdf';
      return new Response(files[file], {headers: {
        ...headers,
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="' + filename + '"',
      }});
    }
    const {name, email, reason, customReason, mobile = '', message = '', website = ''} = data;
    if (website || !reasons.includes(reason) ||
        (reason === 'Other' && (typeof customReason !== 'string' || !customReason.trim() ||
          customReason.length > 100 || /[\r\n]/.test(customReason))) ||
        typeof name !== 'string' || !name.trim() || name.length > 100 || /[\r\n]/.test(name) ||
        typeof email !== 'string' || email.length > 254 ||
        !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ||
        typeof mobile !== 'string' || !/^[0-9+(). -]{0,30}$/.test(mobile) ||
        typeof message !== 'string' || message.length > 600) return respond(400);

    try {
      const result = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + env.RESEND_API_KEY,
          'Content-Type': 'application/json',
          'User-Agent': 'MuraliPortfolio/1.0',
        },
        body: JSON.stringify({
          from: env.RESEND_FROM,
          to: [recipient],
          reply_to: email,
          subject: 'Portfolio: ' + reason,
          text: [
            'Name: ' + name.trim(), 'Email: ' + email,
            'Reason: ' + (reason === 'Other' ? customReason.trim() : reason),
            ...(mobile ? ['Mobile: ' + mobile] : []),
            ...(message.trim() ? ['', 'Message:', message.trim()] : []),
          ].join('\n'),
        }),
        signal: AbortSignal.timeout(10000),
      });
      return respond(result.ok && (await result.json()).id ? 204 : 502);
    } catch {
      return respond(502);
    }
  },
};
