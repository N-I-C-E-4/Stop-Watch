import { useState , useEffect , useRef} from "react";
function StopWatch() {
    const [isStart , setIsStart] = useState(false);
    const startTime = useRef(0);
    const itrivalId = useRef(null);
    const [allTimeSinceStart , setAllTimeSinceStart] = useState(0);
    useEffect(()=>{
        if (isStart){
            itrivalId.current = setInterval(()=>{
                setAllTimeSinceStart( Date.now() - startTime.current);
            },10)
        }
        return()=>{
            clearInterval(itrivalId.current)
        }
    },[isStart])
    function start (){
        setIsStart(true);
        startTime.current = Date.now() - allTimeSinceStart;
    }
    function stop (){
        setIsStart(false);
    }
    function reset (){
        setAllTimeSinceStart(0);
        setIsStart(false);
    }
    function formatting(){
        let hours = Math.floor(allTimeSinceStart / 1000 / 60 / 60) ;
        let mins = Math.floor((allTimeSinceStart / 1000 / 60) % 60 );
        let sec = Math.floor((allTimeSinceStart / 1000) % 60) ;
        let ms = Math.floor((allTimeSinceStart%1000)/10);
        return `${paddingZero(hours)}:${paddingZero(mins)}:${paddingZero(sec)}.${paddingZero(ms)}`
    }
    function paddingZero(number){
        return number < 10 ? "0"+number : number ;
    }
    return (
        <>
            <div className="stop-watch">
                <div className="title">Stop watch</div>
                <div className="display">{formatting()}</div>
                <div className="controlling">
                    <button onClick={start} className="Start-button">
                    Start</button>
                    <button onClick={stop} className="Stop-button">Stop
                    </button>
                    <button onClick={reset} className="Reset-button">Reset
                    </button>
                </div>
            </div>
        </>
    );
}
export default StopWatch ;
