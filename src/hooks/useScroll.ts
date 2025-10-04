import { useEffect, useState } from "react";


interface IUseScrollProps {
    minimumScroll?: number;
}
export const useScroll = ({ minimumScroll = 100 }: IUseScrollProps) => {
    const [currentScroll, setCurrentScroll] = useState<number>(0);
    const [isScrolled, setIsScrolled] = useState<boolean>(false);

    const handleScroll = () => {
        const currentScrollPosition = window.scrollY;
        setCurrentScroll(currentScrollPosition)
        if (currentScrollPosition > minimumScroll) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false)
        }
    }

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
    }, [])


    return [isScrolled, currentScroll];
}