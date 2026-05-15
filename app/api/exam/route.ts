import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  };

  if (request.method === "OPTIONS") {
    return new NextResponse(null, {
      status: 200,
      headers: corsHeaders
    });
  }

  try {
    const body = await request.json();
    const { examType, examId } = body;

    if (!examType || !examId) {
      return NextResponse.json(
        { success: false, error: "البيانات غير مكتملة" },
        { status: 400, headers: corsHeaders }
      );
    }

    let apiUrl = "";
    let refererUrl = "";

    if (examType === "theoretical") {
      apiUrl = "https://www.mot.gov.ps/theoretical-exam/search";
      refererUrl = "https://www.mot.gov.ps/theoretical-exam";
    } else if (examType === "practical") {
      apiUrl = "https://www.mot.gov.ps/practical-exam/search";
      refererUrl = "https://www.mot.gov.ps/practical-exam";
    } else {
      return NextResponse.json(
        { success: false, error: "نوع الامتحان غير صالح" },
        { status: 400, headers: corsHeaders }
      );
    }

    const pageResponse = await fetch(refererUrl, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36 Edg/147.0.0.0",
      },
    });

    const setCookieHeader = pageResponse.headers.get("set-cookie");
    let cookies = "";
    let xsrfToken = "";
    let sessionCookie = "";
    
    if (setCookieHeader) {
      const cookieArray = setCookieHeader.split(",").map(cookie => cookie.trim());
      
      for (const cookie of cookieArray) {
        if (cookie.startsWith("XSRF-TOKEN=")) {
          xsrfToken = cookie.split("=")[1].split(";")[0];
        } else if (cookie.startsWith("motgovps_session=")) {
          sessionCookie = cookie.split("=")[1].split(";")[0];
        }
      }
      
      cookies = `XSRF-TOKEN=${xsrfToken}; motgovps_session=${sessionCookie}; cookie_notice_accepted=true;`;
    }

    const pageHtml = await pageResponse.text();
    const csrfTokenMatch = pageHtml.match(/<meta name="csrf-token" content="([^"]+)">/);
    const csrfToken = csrfTokenMatch ? csrfTokenMatch[1] : "";
    
    console.log("Extracted Tokens:", { xsrfToken, sessionCookie, csrfToken });

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Origin": "https://www.mot.gov.ps",
        "Referer": refererUrl,
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36 Edg/147.0.0.0",
        "Cookie": cookies,
        "X-CSRF-TOKEN": csrfToken,
      },
      body: JSON.stringify({
        exam_id: examId
      }),
      signal: AbortSignal.timeout(10000)
    });

    const data = await response.json();
    
    console.log("Response Status:", response.status);
    console.log("Response Headers:", Object.fromEntries(response.headers.entries()));
    console.log("Response Data:", data);

    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: "فشل الاتصال بالخادم", details: data },
        { status: response.status, headers: corsHeaders }
      );
    }

    return NextResponse.json(data, { headers: corsHeaders });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { success: false, error: "حدث خطأ في الخادم" },
      { status: 500, headers: corsHeaders }
    );
  }
}
