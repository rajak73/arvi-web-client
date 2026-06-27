import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const PageSEO = ({ settings, products }) => {
  const location = useLocation();

  const companyName = settings?.companyName || "Arvi Edibles";

  const seoMap = {
    "/": {
      title: `${companyName} | Quality Edible Oils in Hyderabad`,
      description:
        "Arvi Edibles manufactures and supplies quality edible oils for homes, retailers, and distributors.",
    },
    "/products": {
      title: `Products | ${companyName}`,
      description:
        "Explore Arvi Edibles product catalog with edible oil descriptions, health benefits, usage information, and pack sizes.",
    },
    "/benefits": {
      title: `Health Benefits & Usage | ${companyName}`,
      description:
        "Learn health benefits, usage tips, and cooking recommendations for different edible oil types.",
    },
    "/about": {
      title: `About Us | ${companyName}`,
      description:
        "Know the story, values, sourcing standards, and quality approach of Arvi Edibles.",
    },
    "/contact": {
      title: `Contact & Order Inquiry | ${companyName}`,
      description:
        "Submit product inquiry for edible oil supply, bulk quantity, retail, and distributor requirements.",
    },
    "/admin/login": {
      title: `Admin Login | ${companyName}`,
      description: "Admin login for ArviWeb content management.",
    },
    "/admin/dashboard": {
      title: `Admin Dashboard | ${companyName}`,
      description: "Manage products, settings, and inquiries for ArviWeb.",
    },
  };

  let currentSEO = seoMap[location.pathname];

  if (location.pathname.startsWith("/products/")) {
    const productId = location.pathname.split("/products/")[1];
    const product = products?.find((item) => item._id === productId);

    currentSEO = {
      title: product
        ? `${product.name} | ${companyName}`
        : `Product Details | ${companyName}`,
      description: product
        ? `${product.name}: ${product.description}`
        : "View edible oil product details, health benefits, usage, and pack sizes.",
    };
  }

  if (location.pathname.startsWith("/admin/dashboard/products")) {
    currentSEO = {
      title: `Manage Products | ${companyName}`,
      description: "Add, edit, and delete edible oil products.",
    };
  }

  if (location.pathname.startsWith("/admin/dashboard/settings")) {
    currentSEO = {
      title: `Website Settings | ${companyName}`,
      description: "Update logo, brand colors, contact details, and website content.",
    };
  }

  if (location.pathname.startsWith("/admin/dashboard/inquiries")) {
    currentSEO = {
      title: `Customer Inquiries | ${companyName}`,
      description: "View and manage customer and distributor inquiries.",
    };
  }

  const title = currentSEO?.title || `${companyName} | Edible Oils`;
  const description =
    currentSEO?.description ||
    "Professional edible oils business website with product catalog and inquiry form.";

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="keywords"
        content="Arvi Edibles, edible oils, cooking oil, sunflower oil, groundnut oil, rice bran oil, mustard oil, Hyderabad oil supplier"
      />
      <meta name="author" content={companyName} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={companyName} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default PageSEO;
