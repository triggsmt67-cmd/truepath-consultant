import type { PostNode } from "./wordpress";

// Keep the preview, article list and sitemap together until the edits move
// into WordPress. A newer CMS revision always wins, including its Yoast title.
export function reviseBusinessHubGuide(post: PostNode): PostNode {
  if (
    post.slug !== "businesses-in-chatgpt-for-service-businesses" ||
    post.modified !== "2026-12-05T19:44:05.000Z"
  ) return post;

  const content = post.content
    ?.replace(
      /<p\b[^>]*>If your plumbing business[\s\S]*?generally unavailable\.<\/a><\/p>\s*<p\b[^>]*>That[\s\S]*?ask the question a customer would\.<\/p>/,
      `<p>If you own the business or have permission to manage it, you can check your options in <a href="https://chatgpt.com/business-hub/">ChatGPT Business Hub</a>. You’ll have to verify that you represent the business before you can manage the listing.</p>
       <p>But say I’m sitting here in Lolo and my water heater just quit. I don’t know the name of your plumbing company. How would I find you?</p>`,
    )
    .replace(
      "Note what you searched and what options you saw. If nothing applies, you can stop there.",
      "If Business Hub gives you the option to add your local business, follow the steps there. If it doesn’t, write down what you tried and leave it there for now.",
    )
    .replace(
      /OpenAI’s setup guide covers all three situations\.<\/a><\/li>\s*<\/([ou]l)>/,
      `OpenAI’s setup guide covers all three situations.</a></li></$1>
       <p>If you’re stuck here, <a href="/services/chatgpt-business-profile">I can check your Business Hub options with you</a>. Tell me what you see when you look up your business. Keep any verification codes to yourself.</p>`,
    )
    .replace("and asked: <strong>", "and asked <strong>")
    .replace(
      "I checked both. One page answered <em>Do they do the job?</em> The other answered <em>Will they come here?</em>",
      "I checked both. The water heater page itself mentions Lolo, too.",
    )
    .replace("Two websites, two different ways of making the answer easy to check. ", "")
    .replace(
      "What I’d check is whether your website and public listings agree on the things that matter: who you are, what work you take, where you go, and how to reach you.",
      "Do your website and public listings agree on the jobs you take, where you go and how to reach you?",
    )
    .replace(
      "In a fresh chat, ask: <strong>“Who replaces water heaters in [town]? Search the web and show me the sources you used.”</strong>",
      "In a fresh chat, try <strong>“Who replaces water heaters in Lolo? Search the web and show me the sources you used.”</strong>",
    )
    .replace(
      "Then try a separate search with your name: <strong>“Does [business name] replace water heaters in [town]? Show me the sources.”</strong>",
      "Now open a separate chat and give it your business name. Ask if your company does that same job in that town and have it show you where it found the answer.",
    );

  const fields = post.aiOverviews?.ai_overviews;
  return {
    ...post,
    title: "How do I get my business on ChatGPT?",
    searchTitle: "How to Get Your Business on ChatGPT | Business Hub Guide",
    excerpt: "Can’t find your company in ChatGPT Business Hub? See when you can add a listing and what a search for a plumber in Lolo turned up.",
    modified: "2026-12-12T00:00:00.000Z",
    content,
    aiOverviews: {
      ai_overviews: {
        ai_quick_answer: "Search ChatGPT Business Hub for the name your customers use. Check the phone number, town and website before you claim a match. If your business is missing, look for an option to add it. Even if you can’t claim a listing, ChatGPT may already be telling people about you.",
        ai_faqs: fields?.ai_faqs?.replace(
          "OpenAI says adding a new local listing is generally unavailable. Search using the name customers know and use the options shown for your business. Don’t claim a similar listing that belongs to someone else.",
          "Only if Business Hub offers that option for your business. Check the town, website and phone number first. If the only listing belongs to another shop, leave it alone.",
        ),
      },
    },
  };
}
