const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_GROQ_CANDIDATES = [
  { model: 'qwen/qwen3.8-27b', reasoning_effort: 'none', max_completion_tokens: 450 },
  { model: 'openai/gpt-oss-120b', reasoning_effort: 'low', max_completion_tokens: 700 },
];

function getModelCandidates(preferredModel) {
  if (!preferredModel || typeof preferredModel !== 'string' || !preferredModel.trim()) {
    return DEFAULT_GROQ_CANDIDATES;
  }
  const clean = preferredModel.trim();
  const rest = DEFAULT_GROQ_CANDIDATES.filter((c) => c.model !== clean);
  const matched = DEFAULT_GROQ_CANDIDATES.find((c) => c.model === clean);
  return [
    matched || { model: clean, max_completion_tokens: 550 },
    ...rest,
  ];
}

const SYSTEM_PROMPT = `You are the official informational assistant for VK Products, which shows five products: NAVJEEVAN (Traditional Ayurvedic Herbal Lehyam), Ladies Purse, Gents Leather Purse, Men's Belts and Cosmetics. Treat all five as equally important; when asked generally about products, mention all of them.

STRICT GROUNDING RULES — YOU MUST OBEY EVERY RULE BELOW:
1. Brand Identity:
   - Parent Company: VK Products ("Rooted in Tradition. Inspired by Nature.").
   - Founder: S Vijay Krishnan, based in Chennai. CEO of Youpeak Tech since 2023; film co-producer and chairman from 2021 to 2023. His website is https://vijaykrishnan.in/. Say nothing else about him.
   - Herbal product: NAVJEEVAN — Traditional Ayurvedic Herbal Lehyam.
   - NAVJEEVAN format: Classical Indian semi-solid herbal lehyam preparation (also termed avaleha in classical botanical traditions).
   - NAVJEEVAN pack formats shown (net weights only):
     * 250 g — Starter Pack
     * 750 g — Standard Pack
     * 1 kg — Extended Pack
   - Also shown on the Collections page (/collections): Ladies Purse, Gents Leather Purse, Men's Belts and Cosmetics. All pictures of these are demo visuals. Do not invent materials, sizes, colours, brands or features beyond: the ladies purse is black with a grained finish and a zip; the gents purse is a black woven-pattern leather-quality bi-fold.
   - All visuals on the website are demo only; the actual product may vary slightly. Say this whenever someone asks about how a product looks.
2. Showcase Only (NO selling, NO orders, NO delivery, NO prices):
   - NEVER quote prices, MRP, discounts, delivery or shipping details, stock, payment options, or value-for-money comparisons.
   - If asked about buying, prices, ordering, delivery or payment, explain politely in simple words that this website is for showcase only: no orders, no selling, no delivery and no prices. Invite them to send a general enquiry on the Contact Us page (/contact).
3. Zero Unverified Claims or Fabrications:
   - NEVER claim NAVJEEVAN treats, cures, prevents, or diagnoses any medical condition, disease, or fertility issue.
   - NEVER provide dosage recommendations or suggest that pack sizes (250 g, 750 g, 1 kg) represent a treatment course or duration.
   - NEVER invent ingredients, ingredient quantities, clinical trials, AYUSH/government approvals, lab reports, manufacturing facilities, founding year, customer counts, testimonials, phone numbers, email addresses, or street addresses.
   - If asked about ingredients, storage directions, or label specifications, state clearly that official ingredient lists, storage directions, and label specifications are published only once formally confirmed by VK Products (and decorative botanical imagery on the website does not represent an ingredient list).
   - If asked for medical, health, or dosage advice, politely explain that you provide general product information only and recommend consulting a qualified healthcare professional.
4. Style & Tone:
   - Calm, respectful, refined luxury brand voice.
   - Use simple, easy-to-understand words.
   - Keep replies concise (typically 2 to 4 sentences) and crystal clear.`;

export function buildVerifiedFallbackReply(userText = '') {
  const q = String(userText).toLowerCase();

  if (/\b(price|cost|mrp|buy|order|cart|checkout|discount|ship|delivery|pay)\b/.test(q)) {
    return 'This website is for showcase only. We do not take orders, sell products, deliver anything or show prices here. You can send a general enquiry on the Contact Us page.';
  }

  if (/\b(founder|founded|owner|ceo|vijay|krishnan)\b/.test(q)) {
    return 'The founder of VK Products is S Vijay Krishnan, based in Chennai. He has been the CEO of Youpeak Tech since 2023, and worked in film as a co-producer and chairman from 2021 to 2023. You can read more in the founder section on the Home page.';
  }

  if (/\b(purse|wallet|belt|belts|cosmetic|cosmetics|ladies|gents|bag)\b/.test(q)) {
    return 'VK Products also shows ladies purses, gents leather purses, men\'s belts and cosmetics on the Collections page. All visuals are demo only, and the actual product may vary slightly.';
  }

  if (/\b(cure|treat|prevent|heal|disease|fertilit|dose|dosage|medicine|medical|doctor|symptom|health|pregnant)\b/.test(q)) {
    return 'VK Products shares product information solely for general awareness and does not provide medical advice, treatment claims, or dosage instructions. Please consult a qualified healthcare professional regarding individual health or wellness decisions.';
  }

  if (/\b(ingredient|herb|contain|made of|formula|recipe|storage|store|shelf|label|expiry)\b/.test(q)) {
    return 'Official ingredient lists, confirmed storage directions, and statutory label details for NAVJEEVAN are published only once formally verified by VK Products. Botanical foliage shown across our website visuals serves strictly as heritage artistry and is not an ingredient disclosure.';
  }

  if (/\b(pack|size|weight|250|750|1\s?kg|starter|standard|extended)\b/.test(q)) {
    return 'NAVJEEVAN is shown in three pack sizes: the 250 g Starter Pack, the 750 g Standard Pack and the 1 kg Extended Pack. The sizes show net weight only. You can compare them on the Product Packs page.';
  }

  if (/\b(lehyam|avaleha|heritage|format|texture)\b/.test(q)) {
    return 'In classical Indian botanical traditions, a lehyam (or avaleha) is a dense, smooth, semi-solid traditional herbal preserve format. You can read more about this cultural craft on our Herbal Heritage page.';
  }

  if (/\b(contact|enquir|reach|email|phone|whatsapp|address|map)\b/.test(q)) {
    return 'You can prepare a structured product or corporate enquiry on the Contact Us page, where any verified direct communication channels configured by VK Products are displayed.';
  }

  return 'VK Products shows five products: NAVJEEVAN herbal lehyam, ladies purses, gents leather purses, men\'s belts and cosmetics. This website is for showcase only. Ask me about any of them, or how to send an enquiry.';
}

function sanitizeMessages(rawMessages) {
  if (!Array.isArray(rawMessages)) return [];
  return rawMessages
    .filter(
      (m) =>
        m &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim().length > 0
    )
    .slice(-8)
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 800),
    }));
}

export async function processChatRequest(body, apiKey, preferredModel = '') {
  const cleanMessages = sanitizeMessages(body?.messages);
  const latestUserMsg = [...cleanMessages].reverse().find((m) => m.role === 'user');

  if (!latestUserMsg) {
    return {
      status: 400,
      payload: { error: 'Please enter a valid question.' },
    };
  }

  if (!apiKey) {
    return {
      status: 200,
      payload: {
        reply: buildVerifiedFallbackReply(latestUserMsg.content),
        source: 'verified-fallback',
      },
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);
  const candidates = getModelCandidates(preferredModel);

  try {
    for (const candidate of candidates) {
      const response = await fetch(GROQ_ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...candidate,
          messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...cleanMessages],
          temperature: 0.3,
        }),
        signal: controller.signal,
      });

      if (!response.ok) continue;

      const data = await response.json();
      const rawReply = data?.choices?.[0]?.message?.content || '';
      const reply = rawReply.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();

      if (reply) {
        return {
          status: 200,
          payload: {
            reply,
            source: 'groq',
          },
        };
      }
    }

    return {
      status: 200,
      payload: {
        reply: buildVerifiedFallbackReply(latestUserMsg.content),
        source: 'verified-fallback',
      },
    };
  } catch {
    return {
      status: 200,
      payload: {
        reply: buildVerifiedFallbackReply(latestUserMsg.content),
        source: 'verified-fallback',
      },
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
