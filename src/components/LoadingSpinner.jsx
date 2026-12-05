import { Oval } from "react-loader-spinner"
function LoadingSpinner(){
    return(
        <div className="loading">
            <Oval
                height={50}
                width={50}
                color="#4fa94d"
                secondaryColor="#4fa94d"
            />

            <p>Загрузка погоды</p>
        </div>
    );
}

export default LoadingSpinner