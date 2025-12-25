import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  try {
    const formData = await request.formData();
    const email = formData.get('email');

    // 1. Validate email
    if (!email || typeof email !== 'string') {
      return new Response(
        JSON.stringify({ 
          success: false, 
          message: 'Email không hợp lệ' 
        }), 
        { status: 400 }
      );
    }

    // -----------------------------------------------------
    // YOUR BACKEND LOGIC GOES HERE
    // -----------------------------------------------------
    // Currently, we will log it to the server console.
    // In production, you would:
    // 1. Save to a database (MySQL, MongoDB,など)
    // 2. Send to an email service (Resend, Mailchimp,など)
    // 3. Send a confirmation email to the user
    
    console.log('------------------------------------------------');
    console.log('📬 NEW NEWSLETTER SUBSCRIPTION RECEIVED');
    console.log(`📧 Email: ${email}`);
    console.log(`⏰ Time: ${new Date().toLocaleString('vi-VN')}`);
    console.log('------------------------------------------------');

    // Simulate network delay for better UX
    await new Promise(resolve => setTimeout(resolve, 1000));

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Đăng ký thành công!' 
      }), 
      { status: 200 }
    );
  } catch (error) {
    console.error('Newsletter error:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        message: 'Có lỗi xảy ra, vui lòng thử lại sau.' 
      }), 
      { status: 500 }
    );
  }
}
