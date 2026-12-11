import { seedLocalAdminUser } from "../shared/admin-user";
import { clearAllData, createAdminClient } from "../shared/helper";
import { createBillContents } from "./bill-contents-data";
import {
  bills,
  createBillsTags,
  dietSessions,
  tagajoBillMeta,
  tags,
} from "./data";

// 多賀城市議会 令和8年第1〜4回定例会のシード。
// 議案等99件（第4回の15件は審議結果未公表のため coming_soon）＋
// 一般質問の記録4件。インタビュー／デモ用 fixture は投入しない
// （AI機能は無効化している）。
async function seedDatabase() {
  const supabase = createAdminClient();
  console.log("🌱 Starting database seeding...");

  try {
    await clearAllData(supabase);
    await seedLocalAdminUser(supabase);

    console.log("🏷️  Inserting tags...");
    const { data: insertedTags, error: tagsError } = await supabase
      .from("tags")
      .insert(tags)
      .select("id, label");
    if (tagsError) {
      throw new Error(`Failed to insert tags: ${tagsError.message}`);
    }
    if (!insertedTags) {
      throw new Error("No tags were inserted");
    }
    console.log(`✅ Inserted ${insertedTags.length} tags`);

    console.log("🏛️  Inserting diet sessions...");
    const { data: insertedDietSessions, error: dietSessionsError } =
      await supabase
        .from("diet_sessions")
        .insert(dietSessions)
        .select("id, slug");
    if (dietSessionsError) {
      throw new Error(
        `Failed to insert diet sessions: ${dietSessionsError.message}`
      );
    }
    if (!insertedDietSessions) {
      throw new Error("No diet sessions were inserted");
    }
    console.log(`✅ Inserted ${insertedDietSessions.length} diet sessions`);

    const sessionIdBySlug = new Map(
      insertedDietSessions.map((s) => [s.slug, s.id])
    );
    const billsWithSession = bills.map((bill, index) => {
      const meta = tagajoBillMeta[index];
      const dietSessionId = meta
        ? sessionIdBySlug.get(meta.sessionSlug)
        : undefined;
      if (!dietSessionId) {
        throw new Error(`Diet session not found for bill: ${bill.name}`);
      }
      return { ...bill, diet_session_id: dietSessionId };
    });

    console.log("📄 Inserting bills...");
    const { data: insertedBills, error: billsError } = await supabase
      .from("bills")
      .insert(billsWithSession)
      .select("id, name");
    if (billsError) {
      throw new Error(`Failed to insert bills: ${billsError.message}`);
    }
    if (!insertedBills) {
      throw new Error("No bills were inserted");
    }
    console.log(`✅ Inserted ${insertedBills.length} bills`);

    console.log("📚 Inserting bill contents...");
    const billContents = createBillContents(insertedBills);
    const { data: insertedContents, error: contentsError } = await supabase
      .from("bill_contents")
      .insert(billContents)
      .select("id");
    if (contentsError) {
      throw new Error(
        `Failed to insert bill contents: ${contentsError.message}`
      );
    }
    if (!insertedContents) {
      throw new Error("No bill contents were inserted");
    }
    console.log(`✅ Inserted ${insertedContents.length} bill contents`);

    console.log("🔗 Inserting bills-tags relations...");
    const billsTags = createBillsTags(insertedBills, insertedTags);
    const { data: insertedBillsTags, error: billsTagsError } = await supabase
      .from("bills_tags")
      .insert(billsTags)
      .select();
    if (billsTagsError) {
      throw new Error(
        `Failed to insert bills-tags relations: ${billsTagsError.message}`
      );
    }
    if (!insertedBillsTags) {
      throw new Error("No bills-tags relations were inserted");
    }
    console.log(`✅ Inserted ${insertedBillsTags.length} bills-tags relations`);

    console.log("🎉 Database seeding completed successfully!");
    console.log("\n📊 Summary:");
    console.log(`  Diet Sessions: ${insertedDietSessions.length}`);
    console.log(`  Tags: ${insertedTags.length}`);
    console.log(`  Bills: ${insertedBills.length}`);
    console.log(`  Bill Contents: ${insertedContents.length}`);
    console.log(`  Bills-Tags Relations: ${insertedBillsTags.length}`);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
