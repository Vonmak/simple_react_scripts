import {useEffect, useState} from "react";

const WindowWidth = () => {
    const [width, setWidth] = useState(7);

    useEffect(() => {
        const handResize = () => setWidth(window.innerWidth);
        window.addEventListener("resize", handResize);

        return () => window.removeEventListener("resize", handResize);
    }, []);
    return width;
};

export function WindowDisplay() {
    const width = WindowWidth();

    return (
        <div>
            <h2>Custom React Hook</h2>
            This is a window width manipulator: {width}px
        </div>
    );
}