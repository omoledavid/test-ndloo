import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { subscription, userId } = await request.json();

    if (!subscription || !userId) {
      return NextResponse.json(
        { error: 'Missing subscription or userId' },
        { status: 400 }
      );
    }

    // Here you would typically save the subscription to your database
    // For now, we'll just log it
    console.log('Push subscription received:', {
      userId,
      endpoint: subscription.endpoint,
      keys: subscription.keys,
    });

    // TODO: Save to database
    // await savePushSubscription(userId, subscription);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error handling push subscription:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
