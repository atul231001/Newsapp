import React, { useState, useEffect } from 'react';
import NewsItem from './newsItem';
import Loading from './loading';
// import PropTypes from 'prop-types';
import InfiniteScroll from 'react-infinite-scroll-component';
const News = (props) => {

    const capitalizeFirstLetter = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    };

    const [articles, setArticles] = useState([])
    const [loading, setloading] = useState(true)
    const [page, setPage] = useState(1)
    const [totalArticles, setTotalArticles] = useState(0)

    const updateNews = async () => {
        props.setProgress(10)
        const apiKey = '34b9053f9d394b98a97073275d9affc4';
        let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${apiKey}&page=${page}&pageSize=${props.pageSize}`;
        setloading(true);
        let data = await fetch(url);
        props.setProgress(30)
        let parsedData = await data.json();
        props.setProgress(50)
        setArticles(parsedData.articles)
        setTotalArticles(parsedData.totalResults)
        setloading(false)
        props.setProgress(100)
    }

    useEffect(() => {
    document.title = `${capitalizeFirstLetter(props.category)} - News App`;
        updateNews();
        // eslint-disable-next-line
    }, []);


    const fetchMoreData = async () => {
        const apiKey = '34b9053f9d394b98a97073275d9affc4';
        let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${apiKey}&page=${page + 1}&pageSize=${props.pageSize}`;
        setPage(page + 1);
        let data = await fetch(url);
        let parsedData = await data.json();
        setArticles(articles.concat(parsedData.articles))
        setloading(false)
    };
    return (
        <>
            <h2 style={{ textAlign: 'center', marginTop: '50px' }}>
                <b>News Top  - {capitalizeFirstLetter(props.category)} Headlines</b>
            </h2>
            {loading && (
                <div style={{ height: '10px', textAlign: 'center' }}>
                    <Loading />
                </div>
            )}
            <InfiniteScroll
                className="scroll-container"
                dataLength={articles.length}
                next={fetchMoreData}
                hasMore={articles.length !== totalArticles}
                loader={<Loading />}
            >
                <div className='my-3' style={{ marginLeft: '50px', marginRight: '50px' }} >
                    <div className='row my-2'>
                        {articles.map((element,index) => {
                            return (
                                <div className='col-md-3 my-2' key={`${element.url}-${index}`}>
                                    <NewsItem
                                        title={element.title ? element.title.slice(0, 50) : 'Title Not Found'}
                                        description={element.description ? element.description.slice(0, 60) : 'Error Description Not Found'}
                                        imageUrl={
                                            element.urlToImage
                                                ? element.urlToImage
                                                : 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Image_not_available.png/640px-Image_not_available.png'
                                        }
                                        url={element.url}
                                        time={element.publishedAt}
                                        company={element.author ? element.author : 'unknown'}
                                        companyName={element.source.name}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </InfiniteScroll>
        </>

    )
}
export default News

// News.defaultProps = {
//     pageSize: 8,
//     category: 'business',
//     country: 'us',
// };

// News.propTypes = {
//     pageSize: PropTypes.number,
//     category: PropTypes.string,
//     country: PropTypes.string,
// };
