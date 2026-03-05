import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Container, Spinner, Image } from "react-bootstrap";

const BASE_URL = "http://localhost:5000";

function SingleCaseStudy() {
  const { slug } = useParams();
  const [caseStudy, setCaseStudy] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch data using the slug parameter from the URL
        const res = await axios.get(`${BASE_URL}/api/case-studies/${slug}`);
        setCaseStudy(res.data.data);
      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [slug]);

  // Sanitizer to handle Windows backslashes and missing prefixes in your DB
  const getImageUrl = (imagePath) => {
    if (!imagePath) return "";
    
    // Fix absolute Windows disk paths (F:\...)
    if (imagePath.includes(':')) {
      const filename = imagePath.split('\\').pop();
      return `${BASE_URL}/uploads/${filename}`;
    }

    // Convert backslashes to forward slashes for the browser
    const cleanPath = imagePath.replace(/\\/g, '/');

    // Ensure the path correctly includes /uploads/ prefix
    if (cleanPath.startsWith('uploads/')) {
      return `${BASE_URL}/${cleanPath}`;
    }
    return `${BASE_URL}/uploads/${cleanPath}`;
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" />
      </Container>
    );
  }

  if (!caseStudy) return <Container className="text-center py-5"><h3>Case Study Not Found</h3></Container>;

  return (
    <Container className="py-5" style={{ marginTop: "80px" }}>
      <h2 className="mb-4">{caseStudy.title}</h2>
      {caseStudy.image && (
        <Image
          src={getImageUrl(caseStudy.image)}
          alt={caseStudy.title}
          className="img-fluid mb-4 w-100"
          style={{ borderRadius: "15px", maxHeight: "500px", objectFit: "cover" }}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://via.placeholder.com/800x400?text=Image+Not+Found";
          }}
        />
      )}
      <div className="mt-4">
        <p className="lead" style={{ whiteSpace: "pre-wrap" }}>
          {caseStudy.fullDescription}
        </p>
      </div>
    </Container>
  );
}

export default SingleCaseStudy;