import {useEffect, useState} from "react";

type dataType = {
    message: string;
};

export function API() {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<dataType | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            console.log("we are here!");
            try {
                await new Promise((resolve) => setTimeout(resolve, 2000));
                setData({ message: "Data successfully fetched" });
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div>
            <h2>This is the api data practise.</h2>
            <div> {loading ? <p>Loading ...</p> : <p> {data?.message}</p>}</div>
        </div>
    );
}