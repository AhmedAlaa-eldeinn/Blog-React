function PostCard({ post }) {
  return (
    <div className="col-md-6 col-lg-4 mb-4 d-flex">
      <div className="card flex-fill h-100">
        <img src={post.image} className="card-img-top" alt={post.title} />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{post.title}</h5>
          <p className="card-text">{post.description}</p>
          <div className="mt-auto">
            <span className="badge bg-secondary me-2">{post.category}</span>
            <small className="text-muted">
              {new Date(post.date).toLocaleDateString()}
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostCard;
