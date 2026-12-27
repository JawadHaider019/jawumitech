import crypto from "crypto";
import { getDb } from "@/lib/mongodb";

const COLLECTION = "leads";

function serializeLead(doc) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return rest;
}

function cleanStr(val, maxLen = 500) {
  return String(val || "").trim().slice(0, maxLen);
}

export async function readLeads() {
  const db = await getDb();
  const docs = await db
    .collection(COLLECTION)
    .find({})
    .sort({ createdAt: -1 })
    .limit(500)
    .toArray();
  return docs.map(serializeLead);
}

export async function createLead(input) {
  const db = await getDb();
  const newLead = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "New",
    source: cleanStr(input.source || "Website Form", 80),
    name: cleanStr(input.name, 120),
    email: cleanStr(input.email, 160).toLowerCase(),
    company: cleanStr(input.company, 140),
    region: cleanStr(input.region, 80),
    interest: cleanStr(input.interest, 140),
    budget: cleanStr(input.budget, 100),
    timeline: cleanStr(input.timeline, 100),
    referenceUrl: cleanStr(input.referenceUrl, 300),
    notes: cleanStr(input.notes, 3000),
  };

  await db.collection(COLLECTION).insertOne({ ...newLead });
  return newLead;
}

export async function updateLeadStatus(id, status) {
  const db = await getDb();
  const result = await db.collection(COLLECTION).findOneAndUpdate(
    { id: String(id) },
    { $set: { status, updatedAt: new Date().toISOString() } },
    { returnDocument: "after" }
  );
  return serializeLead(result);
}

export async function deleteLead(id) {
  const db = await getDb();
  const result = await db.collection(COLLECTION).deleteOne({ id: String(id) });
  return result.deletedCount > 0;
}
