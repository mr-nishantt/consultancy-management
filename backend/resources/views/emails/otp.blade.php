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
                <h2 style="color: #333;">Your Verification Code</h2>
                <p>Hi {{ $user->first_name }},</p>
                <p>Use the following code to complete your verification:</p>
                <table cellpadding="0" cellspacing="0" style="margin: 30px auto;">
                    <tr>
                        <td align="center" style="background: #e8f0fe; border-radius: 8px; padding: 20px 40px; letter-spacing: 8px; font-size: 32px; font-weight: bold; color: #1a73e8;">
                            {{ $code }}
                        </td>
                    </tr>
                </table>
                <p>This code will expire in 5 minutes.</p>
                <p>If you did not request this code, please ignore this email.</p>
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
