import { useEffect, useState } from "react";
import "./ContentArea.css";
import Card from "./Card";

const ContentArea = ({selectedCategory, searchQuery}) => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);

    const pageSize = 9;
    const MAX_LOAD_MORE = 2;

    useEffect(() => {
        const fetchNews = async () => {
            // setArticles([]);
            setLoading(true);
            setError(null);
            try{
               const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:9000';
               let url = `${apiUrl}/api/news?page=${page}`;

               if(searchQuery){
                   url += `&q=${encodeURIComponent(searchQuery)}`;
               } else if(selectedCategory && selectedCategory !== "all"){
                 url += `&category=${selectedCategory}`;
                } 

                const response = await fetch(url);
                if(!response.ok){
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                if(page == 1) setArticles(data.articles);
                else setArticles(prev => [...prev, ...data.articles]);

            } catch(error) {
                console.error("Error fetching news: ", error);
                setError("Failed to fetch news. Please try again later.");
            }finally{
                setLoading(false);
            }
        };

        fetchNews();
    }, [selectedCategory, searchQuery, page]);

    if (loading) {
    // Show 6 skeletons like cards
        return (
        <div className="content-area">
            {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton-card">
                <div className="skeleton-image"></div>
                <div className="skeleton-text"></div>
                <div className="skeleton-text short"></div>
            </div>
            ))}
        </div>
        );
    }

    if(error){
        return <div className="content-area">Error: {error}</div>
    }

    if(articles.length === 0){
        return <div className="content-area">No news articles found.</div>
    }


  return (
    <>
    <div className="content-area">
        {articles.map((article, index) => (
            <Card 
                key={index}
                title={article.title}
                description={article.description}
                image={article.image}
                source={article.source.name}
                url={article.url}
            />
        ))}
    </div>

    <div className="load-more-container">
        {page <= MAX_LOAD_MORE ? (
            <button onClick={() => setPage(prev => prev + 1)}>Load More...</button>
        ): (
            <p>No more articles to load.</p>
        )}
    </div>
    </>
  );
}

export default ContentArea;