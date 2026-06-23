<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\VerifyOtpRequest;
use App\Http\Requests\Auth\ForgotPasswordRequest;
use App\Http\Requests\Auth\ResetPasswordRequest;
use App\Http\Requests\Auth\EmailVerificationRequest;
use App\Http\Requests\Auth\UpdateProfileRequest;
use App\Http\Requests\Auth\ChangePasswordRequest;
use App\Http\Resources\UserResource;
use App\Http\Resources\LoginLogResource;
use App\Http\Resources\DeviceResource;
use App\Actions\Auth\RegisterAction;
use App\Actions\Auth\LoginAction;
use App\Actions\Auth\LogoutAction;
use App\Actions\Auth\VerifyOtpAction;
use App\Actions\Auth\VerifyEmailAction;
use App\Actions\Auth\ResendEmailVerificationAction;
use App\Actions\Auth\SendOtpAction;
use App\Actions\Auth\ForgotPasswordAction;
use App\Actions\Auth\ResetPasswordAction;
use App\Actions\Auth\ProfileAction;
use App\Actions\Auth\ChangePasswordAction;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(
        RegisterRequest $request,
        RegisterAction $registerAction
    ): JsonResponse {
        $user = $registerAction->execute($request->validated());

        return response()->json([
            'message' => 'Registration successful. Please check your email to verify.',
            'user' => new UserResource($user),
        ], 201);
    }

    public function login(
        LoginRequest $request,
        LoginAction $loginAction
    ): JsonResponse {
        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        if (!$user->email_verified_at) {
            return response()->json([
                'message' => 'Please verify your email before logging in.',
                'requires_verification' => true,
            ], 403);
        }

        $result = $loginAction->execute(
            $user,
            $request->device_name,
            $request->device_agent,
            $request->device_browser,
            $request->ip()
        );

        return response()->json([
            'message' => 'Login successful. Please verify OTP sent to your email.',
            'token' => $result['token'],
            'login_log_id' => $result['login_log_id'],
            'requires_otp' => true,
            'user' => new UserResource($user),
        ]);
    }

    public function logout(
        Request $request,
        LogoutAction $logoutAction
    ): JsonResponse {
        $logoutAction->execute(
            $request->user(),
            $request->input('login_log_id'),
            $request->ip()
        );

        return response()->json(['message' => 'Logged out successfully.']);
    }

    public function verifyOtp(
        Request $request,
        VerifyOtpRequest $otpRequest,
        VerifyOtpAction $verifyOtpAction
    ): JsonResponse {
        $verifyOtpAction->execute(
            $request->user(),
            $otpRequest->code,
            'email'
        );

        return response()->json([
            'message' => 'OTP verified successfully.',
            'user' => new UserResource($request->user()),
        ]);
    }

    public function resendOtp(
        Request $request,
        SendOtpAction $sendOtpAction
    ): JsonResponse {
        $sendOtpAction->execute($request->user(), 'email');

        return response()->json(['message' => 'OTP resent to your email.']);
    }

    public function verifyEmail(
        EmailVerificationRequest $request,
        VerifyEmailAction $verifyEmailAction
    ): JsonResponse {
        $user = User::where('email', $request->email)->firstOrFail();

        $verifyEmailAction->execute($user, $request->token);

        return response()->json(['message' => 'Email verified successfully.']);
    }

    public function resendVerification(
        Request $request,
        ResendEmailVerificationAction $resendAction
    ): JsonResponse {
        $request->validate(['email' => 'required|email']);

        $user = User::where('email', $request->email)->firstOrFail();

        $resendAction->execute($user);

        return response()->json(['message' => 'Verification email resent.']);
    }

    public function forgotPassword(
        ForgotPasswordRequest $request,
        ForgotPasswordAction $forgotPasswordAction
    ): JsonResponse {
        $forgotPasswordAction->execute($request->email);

        return response()->json([
            'message' => 'If the email exists, a reset link has been sent.',
        ]);
    }

    public function resetPassword(
        ResetPasswordRequest $request,
        ResetPasswordAction $resetPasswordAction
    ): JsonResponse {
        $resetPasswordAction->execute(
            $request->email,
            $request->token,
            $request->password
        );

        return response()->json(['message' => 'Password reset successfully.']);
    }

    public function profile(Request $request): JsonResponse
    {
        return response()->json([
            'user' => new UserResource($request->user()),
        ]);
    }

    public function updateProfile(
        UpdateProfileRequest $request,
        ProfileAction $profileAction
    ): JsonResponse {
        $user = $profileAction->execute($request->user(), $request->validated());

        return response()->json([
            'message' => 'Profile updated successfully.',
            'user' => new UserResource($user),
        ]);
    }

    public function changePassword(
        ChangePasswordRequest $request,
        ChangePasswordAction $changePasswordAction
    ): JsonResponse {
        $changePasswordAction->execute(
            $request->user(),
            $request->current_password,
            $request->new_password
        );

        return response()->json(['message' => 'Password changed successfully.']);
    }

    public function loginLogs(Request $request): JsonResponse
    {
        $logs = $request->user()
            ->loginLogs()
            ->latest()
            ->paginate(15);

        return response()->json([
            'logs' => LoginLogResource::collection($logs),
            'meta' => [
                'total' => $logs->total(),
                'page' => $logs->currentPage(),
                'per_page' => $logs->perPage(),
            ],
        ]);
    }

    public function devices(Request $request): JsonResponse
    {
        $devices = $request->user()
            ->devices()
            ->latest('last_active_at')
            ->get();

        return response()->json([
            'devices' => DeviceResource::collection($devices),
        ]);
    }

    public function revokeDevice(Request $request, string $deviceId): JsonResponse
    {
        $device = $request->user()
            ->devices()
            ->where('id', $deviceId)
            ->firstOrFail();

        $device->delete();

        return response()->json(['message' => 'Device revoked successfully.']);
    }
}
