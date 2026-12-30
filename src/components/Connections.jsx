import { useEffect } from "react";
import { BASE_URL } from "@/utils/constants";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "@/utils/connectionSlice";

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchConnections = async () => {
      try {
        const res = await axios.get(BASE_URL + "/user/connections", {
          withCredentials: true,
        });
        dispatch(addConnections(res.data.data));
      } catch (err) {
        console.log(err);
      }
    };

    fetchConnections();
  }, [dispatch]);

  if (!connections) return null;

  if (connections.length === 0) return <h1>no connections found !!!!!</h1>;

  return (
    <>
      <div>Connections</div>
      {connections.map((connection, index) => {
        const { firstName, lastName, age, gender, about, photoURL } = connection;
        return (
          <div key={connection._id || index}>
            <div className="photo_wrapper">
              <img className="w-52 h-52" src={photoURL} alt="" />
              <div className="wrapper flex gap-1 items-center">
                <h4>{firstName}</h4> <h5>{lastName}</h5>
              </div>
              <h5>{age}</h5>
              <h6>{gender}</h6>
              <p>{about}</p>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default Connections;
