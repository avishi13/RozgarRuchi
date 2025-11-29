import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Job from '@/models/Job';

export async function GET() {
    try {
        await connectDB();
        const jobs = await Job.find({ status: 'Active' }).sort({ createdAt: -1 });
        return NextResponse.json({ success: true, data: jobs });
    } catch (error) {
        console.error('Error fetching jobs:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        await connectDB();
        const body = await request.json();

        // Validate required fields
        if (!body.title || !body.postedBy) {
            return NextResponse.json({ error: 'Title and PostedBy are required' }, { status: 400 });
        }

        const newJob = await Job.create(body);
        return NextResponse.json({ success: true, data: newJob }, { status: 201 });
    } catch (error) {
        console.error('Error creating job:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
