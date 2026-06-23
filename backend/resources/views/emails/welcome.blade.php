<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background: #f8f9fa; border-radius: 8px; padding: 40px;">
        <tr>
            <td align="center" style="padding-bottom: 20px;">
                <h1 style="color: #1a73e8; margin: 0;">ConsultancyPro</h1>
            </td>
        </tr>
        <tr>
            <td style="padding: 20px 0;">
                <h2 style="color: #333;">Welcome, {{ $user->first_name }}!</h2>
                <p>Thank you for registering with ConsultancyPro. Your account has been created successfully.</p>
                <p>Please verify your email address to get started. Click the button below to verify:</p>
                <table cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                    <tr>
                        <td align="center" style="background: #1a73e8; border-radius: 4px; padding: 12px 24px;">
                            <a href="{{ config('app.frontend_url') }}/verify-email?token={{ $user->email_verification_token }}"
                               style="color: #fff; text-decoration: none; font-size: 16px; display: block;">
                                Verify Email Address
                            </a>
                        </td>
                    </tr>
                </table>
                <p>If you did not create an account, please ignore this email.</p>
            </td>
        </tr>
        <tr>
            <td style="border-top: 1px solid #ddd; padding-top: 20px; color: #666; font-size: 12px;">
                <p>&copy; {{ date('Y') }} ConsultancyPro. All rights reserved.</p>
            </td>
        </tr>
    </table>
</body>
</html>
