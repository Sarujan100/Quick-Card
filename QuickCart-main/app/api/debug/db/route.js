import { NextResponse } from 'next/server';
import connectDB from '@/config/db';
import mongoose from 'mongoose';

export async function GET(request) {
  try {
    // Try to connect with the application's DB config
    await connectDB();

    // Read mongoose connection state
    const readyState = mongoose.connection.readyState;
    const stateMap = { 0: 'disconnected', 1: 'connected', 2: 'connecting', 3: 'disconnecting' };
    const readyStateStr = stateMap[readyState] || 'unknown';

    // Redact URI for safety when returning to client
    const uri = process.env.MONGODB_URI || '';
    const redacted = uri.replace(/:\/\/[\s\S]*?:.*?@/, '://*****:*****@');

    return NextResponse.json({
      success: true,
      message: 'MongoDB connected successfully',
      uri: redacted,
      readyState,
      readyStateStr,
    }, { status: 200 });
  } catch (error) {
    console.error('DB debug error:', error);
    // Return error message (safe) and redacted URI so user can verify value
    const uri = process.env.MONGODB_URI || '';
    const redacted = uri.replace(/:\/\/[\s\S]*?:.*?@/, '://*****:*****@');
    const readyState = mongoose.connection ? mongoose.connection.readyState : -1;
    return NextResponse.json({ success: false, message: error.message || 'Unknown error', uri: redacted, readyState }, { status: 500 });
  }
}
