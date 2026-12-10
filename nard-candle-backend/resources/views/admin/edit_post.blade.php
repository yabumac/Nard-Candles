@extends('admin.layout')

@section('title', 'Edit Journal Post')

@section('content')
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h1 class="h3 mb-1">Edit Journal Post</h1>
            <p class="text-muted mb-0">Update editorial copy, reference link, or featured photograph.</p>
        </div>
        <a href="{{ route('admin.post') }}" class="btn btn-secondary">
            <i class="fas fa-arrow-left mr-1"></i> Back to Posts
        </a>
    </div>

    <div class="card shadow-sm">
        <div class="card-header bg-primary text-white">
            <h6 class="m-0 font-weight-bold">{{ $post->title }}</h6>
        </div>
        <div class="card-body">
            <form action="{{ route('admin.post.update', $post->id) }}" method="POST" enctype="multipart/form-data">
                @csrf
                @method('PUT')

                <div class="form-group">
                    <label for="title" class="font-weight-bold">Title</label>
                    <input type="text" name="title" id="title" class="form-control" value="{{ old('title', $post->title) }}" required>
                </div>

                <div class="form-group">
                    <label for="short_description" class="font-weight-bold">Article Content</label>
                    <textarea name="short_description" id="short_description" rows="6" class="form-control" required>{{ old('short_description', $post->short_description) }}</textarea>
                </div>

                <div class="form-row">
                    <div class="form-group col-md-6">
                        <label for="link" class="font-weight-bold">Reference Link</label>
                        <input type="url" name="link" id="link" class="form-control" value="{{ old('link', $post->link) }}" required>
                    </div>
                    <div class="form-group col-md-6">
                        <label for="author" class="font-weight-bold">Author</label>
                        <input type="text" name="author" id="author" class="form-control" value="{{ old('author', $post->author) }}">
                    </div>
                </div>

                <div class="form-group">
                    <label for="media" class="font-weight-bold">Replace Cover Image (optional)</label>
                    <input type="file" name="media" id="media" class="form-control-file">
                </div>

                <div class="mt-4">
                    <button type="submit" class="btn btn-primary">Save Changes</button>
                    <a href="{{ route('admin.post') }}" class="btn btn-secondary ml-2">Cancel</a>
                </div>
            </form>
        </div>
    </div>
@endsection
