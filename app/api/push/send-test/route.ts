import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { subscription, title, body, icon, badge } = await request.json();

    if (!subscription || !title || !body) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Here you would typically send the push notification using a service like web-push
    // For now, we'll just log it
    console.log('Test push notification request:', {
      subscription: subscription.endpoint,
      title,
      body,
      icon,
      badge,
    });

    // TODO: Implement actual push notification sending
    // const webpush = require('web-push');
    // await webpush.sendNotification(subscription, JSON.stringify({
    //   title,
    //   body,
    //   icon: icon || '/icons/icon-192x192.png',
    //   badge: badge || '/icons/badge-72x72.png',
    // }));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error sending test push notification:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
