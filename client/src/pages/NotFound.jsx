import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
  return (
    <section className="bg-white">
      <Helmet>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="container-custom py-24 text-center max-w-2xl mx-auto">
        <p className="text-sm font-bold uppercase tracking-widest text-[#0F5132] mb-4">404</p>
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">Page not found</h1>
        <p className="text-lg text-gray-600 mb-10">
          The page you are looking for doesn&apos;t exist or has moved.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/" className="px-6 py-3 rounded-full bg-[#0F5132] text-white font-semibold">
            Go to home
          </Link>
          <Link to="/products" className="px-6 py-3 rounded-full border-2 border-[#0F5132] text-[#0F5132] font-semibold">
            View products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
