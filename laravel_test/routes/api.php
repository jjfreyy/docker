<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/get-test/{id}', function(Request $request) {
    $id = $request->route('id');
    $queries = $request->all();
    return response()->json(
        data: ['id' => $id, 'ss' => ',ass', 'queries' => $queries],
        status: 200,
    );
});

Route::post('/post-test', function(Request $request) {
    $data = $request->all();
    // return $request->wantsJson();
    return $request->input('ho');
    return response()->json(
        data: ['message' => 'Post request received', 'data' => $data],
        status: 200,
    );
});

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');
