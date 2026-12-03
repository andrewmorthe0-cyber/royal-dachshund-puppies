import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const client = createClient(
  "https://jbnopcdcpvblkbicafms.supabase.co",
  "sb_publishable_q6AAGVoAfYpu3q6MAPZMSA_LditX8zw"
);

const puppyRoot = document.getElementById("public-puppy-list");
const accessoryRoot = document.getElementById("public-accessory-list");

function node(tag, text, className) {
  const item = document.createElement(tag);
  if (text !== undefined) item.textContent = text;
  if (className) item.className = className;
  return item;
}
function addPhotos(card, urls, alt) {
  (Array.isArray(urls) ? urls : []).filter(Boolean).forEach(url => {
    const img = node("img");
    img.src = url;
    img.alt = alt;
    img.loading = "lazy";
    card.append(img);
  });
}
function showEmpty(root, message) {
  root.replaceChildren(node("p", message));
}
async function loadPuppies() {
  if (!puppyRoot) return;
  const { data, error } = await client.from("puppies")
    .select("id,coat_color,coat_type,age_text,sex,price_usd,description,image_url,image_urls")
    .eq("status", "available").order("created_at", { ascending: false });
  if (error) return showEmpty(puppyRoot, "Puppy profiles are temporarily unavailable. Please contact us for verified information.");
  if (!data || !data.length) return showEmpty(puppyRoot, "There are no published puppy profiles at the moment. Please check back later.");
  puppyRoot.replaceChildren();
  data.forEach(p => {
    const card = node("article", undefined, "dog-card");
    const photos = Array.isArray(p.image_urls) && p.image_urls.length ? p.image_urls : (p.image_url ? [p.image_url] : []);
    addPhotos(card, photos, "Dachshund profile photograph");
    const content = node("div", undefined, "dog-content");
    content.append(node("span", "Verified profile", "tag"));
    content.append(node("h3", "Dachshund · " + [p.coat_color,p.coat_type].filter(Boolean).join(" · ")));
    const facts = [p.age_text, p.sex].filter(Boolean).join(" · ");
    if (facts) content.append(node("p", facts));
    if (p.price_usd !== null && p.price_usd !== undefined) content.append(node("p", "Price: $" + Number(p.price_usd).toFixed(2) + " USD"));
    if (p.description) content.append(node("p", p.description, "dog-description"));
    const link = node("a", "Make an enquiry", "button button-outline");
    link.href = "#contact";
    link.addEventListener("click", () => {
      const message = document.querySelector("#contact textarea[name='message']");
      if (message) message.value = "Hello, I would like more information about this Dachshund profile. Please share current verified details.";
    });
    content.append(link);
    card.append(content);
    puppyRoot.append(card);
  });
}
async function loadAccessories() {
  if (!accessoryRoot) return;
  const { data, error } = await client.from("accessories")
    .select("id,name,category,price_usd,description,image_urls")
    .eq("status", "available").order("created_at", { ascending: false });
  if (error) return showEmpty(accessoryRoot, "Accessories are temporarily unavailable. Please check back later.");
  if (!data || !data.length) return showEmpty(accessoryRoot, "No accessories are currently listed.");
  accessoryRoot.replaceChildren();
  data.forEach(item => {
    const card = node("article", undefined, "dog-card");
    addPhotos(card, item.image_urls, item.name + " product photograph");
    const content = node("div", undefined, "dog-content");
    content.append(node("span", item.category, "tag"));
    content.append(node("h3", item.name));
    if (item.price_usd !== null && item.price_usd !== undefined) content.append(node("p", "$" + Number(item.price_usd).toFixed(2) + " USD"));
    if (item.description) content.append(node("p", item.description, "dog-description"));
    card.append(content);
    accessoryRoot.append(card);
  });
}
loadPuppies();
loadAccessories();
