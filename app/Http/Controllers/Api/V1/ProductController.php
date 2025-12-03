<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\V1\ProductResource;
use App\Models\Category;
use App\Models\Product;
use App\Traits\ApiResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    use ApiResponse;

    public function index(Request $request)
    {
        $products = Product::active()
            ->with(['category', 'images'])
            ->filter($request->all())
            ->orderBy('created_at', 'desc')
            ->paginate(12);

        return $this->success([
            'products' => ProductResource::collection($products),
            'pagination' => [
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
                'per_page' => $products->perPage(),
                'total' => $products->total(),
            ]
        ]);
    }

    public function show(Product $product)
    {
        if ($product->status !== 'active') {
            return $this->notFound('Product not found');
        }

        $product->load(['category', 'images']);

        return $this->success([
            'product' => new ProductResource($product)
        ]);
    }

    public function getByCategory(Category $category)
    {
        $products = Product::active()
            ->where('category_id', $category->id)
            ->with(['category', 'images'])
            ->orderBy('created_at', 'desc')
            ->paginate(12);

        return $this->success([
            'category' => $category->name,
            'products' => ProductResource::collection($products),
            'pagination' => [
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
                'per_page' => $products->perPage(),
                'total' => $products->total(),
            ]
        ]);
    }
}
