import React from 'react'
import Self from './self.jpg'

const about = (props) => {
    return (
        <div>
            <>
                <div className=" container md-2 my-3 card " style={{ maxwidth: '540px', backgroundColor: props.theme === 'dark' ? 'grey' : 'white', color: props.theme === 'dark' ? 'white' : 'black' }}>
                    <div className="row g-0">
                        <div className="col-md-4">
                            <img src={Self} alt='This is My .......' style={{ width: "400px", marginLeft: "-15px", marginRight: "107px", marginBottom: "1px" }} className="img-fluid" />
                        </div>
                        <div className="col-md-8">
                            <div className="card-body">
                                <h5 className="card-title">Card title</h5>
                                <p className="">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer .</p>

                            </div>
                        </div>
                    </div>
                </div>
            </>
        </div>
    )
}
export default about
