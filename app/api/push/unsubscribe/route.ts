import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { endpoint, userId } = await request.json();

    if (!endpoint || !userId) {
      return NextResponse.json(
        { error: 'Missing endpoint or userId' },
        { status: 400 }
      );
    }

    // Here you would typically remove the subscription from your database
    // For now, we'll just log it
    console.log('Push unsubscription received:', {
      userId,
      endpoint,
    });

    // TODO: Remove from database
    // await removePushSubscription(userId, endpoint);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error handling push unsubscription:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
