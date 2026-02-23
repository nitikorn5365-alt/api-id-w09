import { executeQuery } from "@/lib/db";

// GET : ดึงข้อมูลตาม id
export async function GET(request, { params }) {
    const { id } = await params;

    const topics = await executeQuery(
        "SELECT * FROM conference_topics WHERE id = ?",
        [id]
    );

    return new Response(JSON.stringify(topics), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    });
}

// PUT : แก้ไขข้อมูล
export async function PUT(request, { params }) {
    const { id } = await params;
    const { code, title_en, title_th, description } = await request.json();

    const result = await executeQuery(
        `
        UPDATE conference_topics
        SET
            code = ?,
            title_en = ?,
            title_th = ?,
            description = ?,
            updated_at = NOW()
        WHERE id = ?
        `,
        [code, title_en, title_th, description, id]
    );

    const message = result.affectedRows ? "success" : "error";

    return new Response(
        JSON.stringify({
            message,
            status: 200,
            topic: { id, code, title_en, title_th, description },
        }),
        { headers: { "Content-Type": "application/json" } }
    );
}

// DELETE : ลบข้อมูล
export async function DELETE(request, { params }) {
    const { id } = await params;

    const result = await executeQuery(
        "DELETE FROM conference_topics WHERE id = ?",
        [id]
    );

    const message = result.affectedRows ? "success" : "error";

    return new Response(
        JSON.stringify({
            message,
            status: 200,
            id,
        }),
        { headers: { "Content-Type": "application/json" } }
    );
}
