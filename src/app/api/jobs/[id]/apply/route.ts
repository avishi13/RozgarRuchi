import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Application from '@/models/Application';
import Job from '@/models/Job';

export async function POST(request: Request, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const jobId = params.id;
        const { applicantMobile } = await request.json();

        if (!applicantMobile) {
            return NextResponse.json({ error: 'Applicant mobile number required' }, { status: 400 });
        }

        // Verify Job exists
        const job = await Job.findById(jobId);
        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        // Check if already applied
        const existingApplication = await Application.findOne({ jobId, applicantMobile });
        if (existingApplication) {
            return NextResponse.json({ error: 'Already applied to this job' }, { status: 400 });
        }

        // Create Application
        const application = await Application.create({
            jobId,
            applicantMobile,
            status: 'Pending'
        });

        return NextResponse.json({ success: true, message: 'Application submitted', data: application });
    } catch (error) {
        console.error('Error submitting application:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
