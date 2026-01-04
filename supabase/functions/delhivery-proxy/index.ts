import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

serve(async (req) => {
  // Handle CORS
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const pincode = url.searchParams.get("pincode");

    if (!pincode) {
      return new Response(
        JSON.stringify({ error: "Pincode is required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const apiKey = Deno.env.get("DELHIVERY_API_KEY");
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "DELHIVERY_API_KEY not set" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const delhiveryUrl =
      `https://track.delhivery.com/c/api/pin-codes/json/?filter_codes=${pincode}`;

    const response = await fetch(delhiveryUrl, {
      headers: {
        Authorization: `Token ${apiKey}`,
        Accept: "application/json",
      },
    });

    const data = await response.json();

    const postal = data?.delivery_codes?.[0]?.postal_code;

    // If pincode not serviceable
    if (!postal) {
      return new Response(
        JSON.stringify({
          available: false,
          cod: false,
          pincode,
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const result = {
      available: postal.pre_paid === "Y",
      cod: postal.cod === "Y",
      pincode: postal.pin,
      estimated_days: postal.expected_delivery_days ?? 3,
    };

    return new Response(
      JSON.stringify(result),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
