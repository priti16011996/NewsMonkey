import React, { useEffect,useState } from 'react'
import NewsItems from './NewsItems'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component';
const News =(props)=> {
  const [articles,setArticles]=useState([]);
  const [loading,setLoading]=useState(true);
  const [page,setPage]=useState(1);
  const [totalResults,setTotalResults]=useState(0); 
 const capitalizeFirstLetter=(string)=>{ 
    return string.charAt(0).toUpperCase() + string.slice(1);  
 }


  
  const updateNews= async ()=>{
    props.setProgress(10);
    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pagesize=${props.pageSize}`;
    setLoading(true);
    let data = await fetch(url);
    let parseData = await data.json();
    setArticles(parseData.articles);
    setTotalResults(parseData.totalResults);
    setLoading(false);
    props.setProgress(70);
    props.setProgress(100);
  }
  useEffect(() => {
    document.title = `${capitalizeFirstLetter(props.category)}- NewsMonkey`;
    updateNews();
    // eslint-disable-next-line
  }, []);
 
//   const handlePrevClick =async()=>{
//      setPage(page - 1);
//      updateNews();
//  }
//  const handleNextClick = async () => {
//    setPage(page +1);
//   updateNews();
// }
const  fetchMoreData = async() => {
      let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page+1}&pagesize=${props.pageSize}`;
      setPage(page + 1);
      let data = await fetch(url);
      let parseData = await data.json();
      setArticles(articles.concat(parseData.articles));
      setTotalResults(parseData.totalResults);
  };
    return (
      <>
        {/*<div className="container my-3">*/}
       <div className="container" style={{ marginTop: "90px" }}>
        <h2 className="text-center my-3">
          NewsMonkey - Top {capitalizeFirstLetter(props.category)} Headlines
        </h2>
      </div>

      {loading &&<Spinner/>}
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length < totalResults}
          loader={<Spinner/>}
          style={{ overflow: "hidden" }}
          endMessage={
            <p className="text-center my-3">
              <b>No more news to show</b>
            </p>
          }
        >
        <div className="conainer">
        <div className="row">
          {articles.map((element) => {
            return (
              <div className="col-md-4" key={element.url}>
                <NewsItems
                  title={element.title?element.title:""}
                  description={element.description?element.description:""}
                  imageUrl={element.url?element.urlToImage:""}
                  urlNews={element.url?element.url:""}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name}  
                />
                
              </div>
            )
          })}
        </div>
        </div>
        </InfiniteScroll>
      </>
    )
}
  // static default props
  News.defaultProps = {
    country: 'us',
    pageSize: 5,
    category:'general'
  }
  News.propTypes = {
    country: PropTypes.string.isRequired,
    pageSize: PropTypes.number,
    category: PropTypes.string
  }
export default News;
