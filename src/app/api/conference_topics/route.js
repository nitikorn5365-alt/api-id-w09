import { executeQuery } from "@/lib/db";

// GET : ดึงข้อมูลทั้งหมด
export async function GET() {
    const topics = await executeQuery(
        "SELECT * FROM conference_topics ORDER BY id DESC",
        []
    );

    return new Response(JSON.stringify(topics), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    });
}

// POST : เพิ่มข้อมูลใหม่
export async function POST(request) {
    const { code, title_en, title_th, description } = await request.json();

    const insertTopic = await executeQuery(
        `
        INSERT INTO conference_topics
            (code, title_en, title_th, description, created_at, updated_at)
        VALUES (?, ?, ?, ?, NOW(), NOW())
        `,
        [code, title_en, title_th, description]
    );

    const message = insertTopic.affectedRows ? "success" : "error";

    return new Response(
        JSON.stringify({
            message,
            status: 200,
            topic: { code, title_en, title_th, description },
        }),
        { headers: { "Content-Type": "application/json" } }
    );
}
