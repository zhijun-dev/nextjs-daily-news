import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
    const { email } = await request.json();
    console.log(email);

    //1. create an account
    const resend = new Resend(process.env.RESEND_API_KEY);
    const {error: createError} = await resend.contacts.create({
        email: email,
    });

    if (createError) {
        return NextResponse.json({ error: createError.message }, { status: 500 });
    }

    //2. add account to contact list
    const {error: addError} = await resend.contacts.segments.add({
        email: email,
        segmentId: '99965e09-8d9b-433f-9107-125853febe8d',
    })

    if (addError) {
        return NextResponse.json({ error: addError.message }, { status: 500 });
    }


    // return new Response("OK", { status: 200 });
    return NextResponse.json({ message: "订阅成功" }, { status: 200 });
}