export class PostsClient {

    constructor(request) {
        this.request = request;
    }

    async getPost(id) {
        return await this.request.get(`/posts/${id}`);
    }

    // Send POST request and return the response
    async createPost(payload) {
        return await this.request.post('/posts', {
            data: payload
        });
    }

    // Send PUT request and return the response
    async updatePost(id, payload) {
        return await this.request.put(`/posts/${id}`, {
            data: payload
        });
    }

    // Send PATCH request and return the response
    async patchPost(id, payload) {
        return await this.request.patch(`/posts/${id}`, {
            data: payload
        });
    }

    // Send DELETE request and return the response
    async deletePost(id) {
        return await this.request.delete(`/posts/${id}`);
    }
}
