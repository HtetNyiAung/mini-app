<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\V1\CustomerResource;
use App\Models\Customer;
use App\Services\ApiLoggerService;
use App\Traits\ApiResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class CustomerAuthController extends Controller
{
    use ApiResponse;
    protected $apiLogger;

    public function __construct(ApiLoggerService $apiLogger)
    {
        $this->apiLogger = $apiLogger;
    }

    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:customers',
            'password' => 'required|string|min:8|confirmed',
        ]);

        if ($validator->fails()) {
            return $this->validationError($validator->errors());
        }

        $customer = Customer::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        $token = $customer->createToken('CustomerAPIToken')->accessToken;

        return $this->success([
            'customer' => new CustomerResource($customer),
            'access_token' => $token,
            'token_type' => 'Bearer',
        ], 'Registration successful', 201);
    }

    public function login(Request $request)
    {
        $this->apiLogger->logRequest('customer_auth', $request);

        $response = null;

        try {
            $validator = Validator::make($request->all(), [
                'email' => 'required|email',
                'password' => 'required',
            ]);

            if ($validator->fails()) {
                $response = $this->validationError($validator->errors());
                return $response;
            }

            $customer = Customer::where('email', $request->email)->first();

            if (!$customer || !Hash::check($request->password, $customer->password)) {
                $response = $this->error('Invalid credentials', 401);
                return $response;
            }

            $token = $customer->createToken('CustomerAPIToken')->accessToken;

            $response = $this->success([
                'customer' => new CustomerResource($customer),
                'access_token' => $token,
                'token_type' => 'Bearer',
            ], 'Login successful');

            return $response;

        } finally {
            $this->apiLogger->logResponse('customer_auth', $response);
        }
    }

    public function logout(Request $request)
    {
        $request->user()->token()->revoke();
        return $this->success(null, 'Successfully logged out');
    }

    public function profile(Request $request)
    {
        return $this->success([
            'customer' => new CustomerResource($request->user())
        ]);
    }

    public function updateProfile(Request $request)
    {
        $customer = $request->user();

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|string|max:255',
        ]);

        if ($validator->fails()) {
            return $this->validationError($validator->errors());
        }

        $customer->update($validator->validated());

        return $this->success([
            'customer' => new CustomerResource($customer)
        ], 'Profile updated successfully');
    }

    public function forgotPassword(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email|exists:customers,email',
        ]);

        if ($validator->fails()) {
            return $this->validationError($validator->errors());
        }

        // In production, implement email sending logic here
        return $this->success(null, 'Password reset link sent to your email');
    }
}
