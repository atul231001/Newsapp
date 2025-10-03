import React from 'react'

const newsItem =(props)=> {
   
        let { title, description, imageUrl, url, time, company,companyName } =props;
        return (
            
                <>
                    <div className="card" >
                        <img src={imageUrl} className="card-img-top" alt="..." />
                        <span className="position-absolute top-0 start-100 translate-middle badge bg-info text-dark">
                        {companyName}
                        </span>
                        <div className="card-body">
                            <h5 className='card-title'>{title}</h5>
                            <p className="card-text">{description}</p>
                            <p className='card-text'><small className='text-muted'>By {company} on {new Date(time).toUTCString()}</small></p>
                            <a href={url} className='btn btn-outline-info'><b>Read More</b></a>
                        </div>
                    </div>

                </>
           
        )
   
}
export default newsItem
