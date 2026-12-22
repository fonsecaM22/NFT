import React, { useEffect, useState } from "react";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";


const ItemDetailsSkeleton = () => (
  <>
    <style>{`
  .item-details-skeleton .skeleton {
    background: linear-gradient(90deg, #eee 25%, #f5f5f5 37%, #eee 63%);
    background-size: 400% 100%;
    animation: skeleton-shimmer 1.4s ease infinite;
    display: block;
  }

  .item-details-skeleton .skeleton-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
  }

  .item-details-skeleton .skeleton-image {
    width: 100%;
    height: 450px;
    border-radius: 8px;
  }

  .item-details-skeleton .skeleton-line {
    width: 70%;
    height: 14px;
    border-radius: 6px;
    margin-top: 12px;
  }

  .item-details-skeleton .skeleton-line-short {
    width: 40%;
  }

  @keyframes skeleton-shimmer {
    0% { background-position: 100% 50%; }
    100% { background-position: 0 50%; }
  }
`}</style>

    <div className="item-details-skeleton">
      <div id="wrapper">
        <div className="no-bottom no-top" id="content">
          <section className="mt90 sm-mt-0">
            <div className="container">
              <div className="row">

                {/* NFT image */}
                <div className="col-md-6">
                  <div className="skeleton skeleton-image"></div>
                </div>

                {/* NFT details */}
                <div className="col-md-6">
                  <div className="item_info">

                    {/* Title */}
                    <div className="skeleton skeleton-line" style={{ height: 30, width: "80%" }}></div>

                    {/* Views and likes */}
                    <div className="d-flex mt-3">
                      <div className="skeleton skeleton-line skeleton-line-short mr-4"></div>
                      <div className="skeleton skeleton-line skeleton-line-short"></div>
                    </div>

                    {/* Description */}
                    <div className="mt-4">
                      <div className="skeleton skeleton-line"></div>
                      <div className="skeleton skeleton-line"></div>
                      <div className="skeleton skeleton-line skeleton-line-short"></div>
                    </div>

                    {/* Owner */}
                    <div className="mt-4">
                      <h6>Owner</h6>
                      <div className="d-flex align-items-center">
                        <div className="skeleton skeleton-avatar"></div>
                        <div className="skeleton skeleton-line ml-3" style={{ width: 110 }}></div>
                      </div>
                    </div>

                    {/* Creator */}
                    <div className="mt-4">
                      <h6>Creator</h6>
                      <div className="d-flex align-items-center">
                        <div className="skeleton skeleton-avatar"></div>
                        <div className="skeleton skeleton-line ml-3" style={{ width: 110 }}></div>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="mt-4">
                      <h6>Price</h6>
                      <div className="skeleton skeleton-line" style={{ width: 80 }}></div>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </>
);





const API_URL =
  "https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails";

const ItemDetails = () => {
  const { itemId } = useParams();
  const [itemDetails, setItemDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchItemDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        setItemDetails(null);

        const response = await fetch(`${API_URL}?nftId=${encodeURIComponent(itemId)}`);
        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`);
        }
        const data = await response.json();
        console.log("Fetched item details:", data);
        
        await new Promise(resolve => setTimeout(resolve, 6000)); // Simulate a delay for loading effect

        setItemDetails(data);
      } catch (error) {
        console.error("Error fetching item details:", error);
        setError("Unable to fetch item details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchItemDetails();
  }, [itemId]);

  if (loading) {
    return <ItemDetailsSkeleton />
  }

  if (error) {
    return (
      <div className="container mt-5">
        <h3>{error}</h3>
        <Link to="/">Go back to homepage</Link>
      </div>
    )
  }

  return (
    <>
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            <div className="row">
              <div className="col-md-6 text-center">
                <img
                  src={itemDetails.nftImage}
                  className="img-fluid img-rounded mb-sm-30 nft-image"
                  alt={itemDetails.title}
                />
              </div>
              <div className="col-md-6">
                <div className="item_info">
                  <h2>{itemDetails.title}</h2>

                  <div className="item_info_counts">
                    <div className="item_info_views">
                      <i className="fa fa-eye"></i>
                      {itemDetails.views}
                    </div>
                    <div className="item_info_like">
                      <i className="fa fa-heart"></i>
                      {itemDetails.likes}
                    </div>
                  </div>
                  <p>
                    {itemDetails.description}
                  </p>
                  <div className="d-flex flex-row">
                    <div className="mr40">
                      <h6>Owner</h6>
                      <div className="item_author">
                        <div className="author_list_pp">
                          <Link to="/author">
                            <img className="lazy" src={itemDetails.ownerImage} alt={itemDetails.ownerName} />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to="/author">{itemDetails.ownerName}</Link>
                        </div>
                      </div>
                    </div>
                    <div></div>
                  </div>
                  <div className="de_tab tab_simple">
                    <div className="de_tab_content">
                      <h6>Creator</h6>
                      <div className="item_author">
                        <div className="author_list_pp">
                          <Link to="/author">
                            <img className="lazy" src={itemDetails.creatorImage} alt={itemDetails.creatorName} />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to="/author">{itemDetails.creatorName}</Link>
                        </div>
                      </div>
                    </div>
                    <div className="spacer-40"></div>
                    <h6>Price</h6>
                    <div className="nft-item-price">
                      <img src={EthImage} alt="" />
                      <span>{itemDetails.price}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
    </>
  );
};

export default ItemDetails;
