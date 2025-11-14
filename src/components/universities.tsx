import { useState } from "react";

interface University{
    name: string,
    web_pages: string,
}


function Universities(){
    const [country, setCountry] = useState("");
    const [universities, setUniversities] = useState<University[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchUniversities = async()=>{
        setError("");
        setUniversities([]);

        if (!country){
            setError("Please provide a country name");
            return;
        }

        setLoading(true);

        try{
            const response = await fetch (`http://universities.hipolabs.com/search?country=${country}`);
            const universities = await response.json();

            if (universities.length === 0){
                setError(` No universities found`);
                return;
            }

            setUniversities(universities);
        }
        catch(e){
            const error = e as Error;
            setError(error.message||`Error fetching universities`);
            setLoading(false);
        }
    };
    return ( 
        <div>
            <h1>University Finder</h1>
            <div className="form">
                <input
                type="text" 
                placeholder="Type your country name"
                value={country}
                onChange={(e)=>setCountry(e.target.value)}  />

                <button
                   onClick = {fetchUniversities}
                   disabled = {loading} >
                    {/* {loading? `Searching` :`Search Universities`} */}
                    seach universities
                </button>
            </div>
            
             { error && ( <p id="info" role="alert">{error}</p>)}

        
        <div id="universities">
             {universities.length > 0 &&
            <p>{universities.length} universities found in {country}</p>}
         </div>

        {universities.map((University)=>(
            <a 
            key={University.name}
            href={University.web_pages}
            target="_blank"
            rel="noopenner"><p>{University.name}</p> </a>
        ))}
         
        </div>
    )
}

export default Universities;