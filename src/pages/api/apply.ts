import type { APIRoute } from "astro";
import { Resend } from "resend";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const { role, linkedinUrl } = data;

    if (!role || !linkedinUrl) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    let profile: URL;
    try {
      profile = new URL(linkedinUrl);
      if (
        profile.protocol !== "https:" ||
        !(
          profile.hostname === "linkedin.com" ||
          profile.hostname.endsWith(".linkedin.com")
        ) ||
        !/^\/in\/[^/]+/.test(profile.pathname)
      )
        throw new Error("Invalid profile");
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid LinkedIn profile" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    if (!import.meta.env.RESEND_API_KEY) {
      return new Response(
        JSON.stringify({ error: "Email service is not configured" }),
        { status: 503, headers: { "Content-Type": "application/json" } }
      );
    }
    const escapeHtml = (value: unknown) =>
      String(value ?? "").replace(
        /[&<>"']/g,
        character =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[character]!
      );
    const resend = new Resend(import.meta.env.RESEND_API_KEY);

    const { error: sendError } = await resend.emails.send({
      from: "Randiantech Careers <onboarding@resend.dev>",
      to: "cancela.juancarlos@gmail.com",
      subject: `New application: ${role}`,
      html: `
        <h2>New Job Application</h2>
        <p><strong>Position:</strong> ${escapeHtml(role)}</p>
        <p><strong>LinkedIn:</strong> <a href="${escapeHtml(profile.href)}">${escapeHtml(profile.href)}</a></p>
      `,
    });

    if (sendError) throw new Error(sendError.message);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Application form error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to send application" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};
