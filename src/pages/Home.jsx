import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";

function Home() {
  return (
    <main className=" text-white mt-28 " >
      <section className=" px-0 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 ">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTDfpMFrjgHGwwDwG23L_NOEZ5mCrQ4y_53Q&s" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA7qur8NkX1xw_6CQ3bSAK5Q1k5SKWvJoAoA&s" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbb5qZY1WkKGSpJBwY_LCrQhsX8cUO2kwWrA&s" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFZ2OR_QtNy6oPIx-kHjHfuJO7bXqOsgGz6w&s" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkwkFa852Yi5Ga2iEq2CY2niV-NNfI1fKHPQ&s" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsWKxcIufJ3LWfoMciiiWkJ9lenG8ZAbiULA&s" className="rounded-xl w-[350px] h-[250px] object-cover" />
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 py-24 ">
  <h2 className="text-5xl font-bold mb-0">Why Do We Do</h2>
  <br /><br /><br /><br />

  <div className="grid md:grid-cols-2 gap-10 text-center">

    <div className="grid grid-cols-2 grid-flow-row-3 ">
      <img
        src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSxd6XQA4gJq5CQ_ghd9n_3opku9P_u0zdMO5tyhaT8_5U9uC8f"
        className="rounded-xl w-[400px] h-[100px] object-cover"/>
      <img
        src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTkvq_fGkjwOqfUG0WtFJGB5hfra5U0OxzyZl-dH0Of2vay2Z1W"
        className="rounded-xl w-[400px] h-[100px] object-cover" />
      <img
        src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRRlJwyA7FQmZsXBk77UrHnCa3HJUrMzX4UHOe6fQgpchAlFsmY"
        className="rounded-xl w-[700px] h-[100px] object-cover col-span-2"/>
      <img
        src="https://images.pexels.com/photos/169190/pexels-photo-169190.jpeg"
        className="rounded-xl w-[400px] h-[100px] object-cover" />
      <img
        src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRV9bixCXmLvJixBgI8V74UwOTWSE-ckUea4UuSqRPPrsiTmB6w"
        className="rounded-xl w-[400px] h-[100px] object-cover"/>
    </div>
    <ul className="space-y-4 text-lg leading-relaxed">
      <li>✨ Smart Planning: Seamless, end-to-end event management.</li>
      <li>💼 Team Building: Events that strengthen workplace bonding.</li>
      <li>🎯 Brand Alignment: Experiences shaped around your vision.</li>
      <li>🏆 Reliable Delivery: 250+ events executed with perfection.</li>
      <li>🌍 Cultural Blend: Modern + traditional concepts combined.</li>
      <li>📈 High Engagement: Corporate events that boost morale & impact.</li>
    </ul>

  </div>
</section>
<section className=" text-white py-20 px-6">
  <div className="max-w-7xl mx-auto text-center">
    <h2 className="text-4xl md:text-5xl font-bold mb-16">
      Why AaRaN Events is the Smart Choice for Stress-Free Corporate Events
    </h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
      <div className="flex flex-col items-center space-y-3">
        <img
          src="https://img.icons8.com/?size=100&id=vjbaOD714baL&format=png&color=FFFFFF"
          className="w-16 h-16"
          alt="Agile"
        />
        <p className="text-xl font-semibold">Agile</p>
      </div>

      <div className="flex flex-col items-center space-y-3">
        <img
          src="https://image2url.com/images/1765783592141-f67db176-90ea-45b0-931a-b447f48861b0.png"
          className="w-20 h-20"
          alt="Ideas"
        />
        <p className="text-xl font-semibold">Ideas</p>
      </div>

      <div className="flex flex-col items-center space-y-3">
        <img
          src="https://image2url.com/images/1765783302485-25d11096-eb31-4676-926f-5e2ddc854459.png"
          className="w-20 h-20"
          alt="High Standards"
        />
        <p className="text-xl font-semibold">High Standards</p>
      </div>

      <div className="flex flex-col items-center space-y-3">
        <img
          src="https://img.icons8.com/?size=160&id=7glXU53bLJCI&format=png&color=FFFFFF"
          className="w-20 h-20"
          alt="Fun with Safety"
        />
        <p className="text-xl font-semibold">Fun with Safety</p>
      </div>

      <div className="flex flex-col items-center space-y-3">
        <img
          src="https://image2url.com/images/1765784307378-e74d22fa-da88-4fd5-bf14-2ad984f4c49e.png"
          className="w-20 h-20"
          alt="Prompt Response"
        />
        <p className="text-xl font-semibold">Prompt Response</p>
      </div>

      <div className="flex flex-col items-center space-y-3">
        <img
          src="https://img.icons8.com/?size=100&id=25596&format=png&color=FFFFFF"
          className="w-16 h-16"
          alt="Pro-Active Approach"
        />
        <p className="text-xl font-semibold">Pro-Active Approach</p>
      </div>

      {/* Plan-Do-Check-Act */}
      <div className="flex flex-col items-center space-y-3">
        <img
          src="https://img.icons8.com/?size=160&id=fsEg7R6TluRd&format=png&color=FFFFFF"
          className="w-16 h-16"
          alt="Plan-Do-Check-Act"
        />
        <p className="text-xl font-semibold">Plan-Do-Check-Act</p>
      </div>

      {/* Result Oriented */}
      <div className="flex flex-col items-center space-y-3">
        <img
          src="https://img.icons8.com/?size=100&id=34243&format=png&color=FFFFFF"
          className="w-16 h-16"
          alt="Result Oriented"
        />
        <p className="text-xl font-semibold">Result Oriented</p>
      </div>

    </div>
  </div>
</section>
<br /><br /><br />

      <section className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid md:grid-cols-4 ">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSnYJGoI9mwVK4mRyIJ_Qbs63BH6CDVni1OcDFfy5RW6AKDJ9X" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTXRcxOKvZJtZRWIzr-teQu_QTg1B0zpuqscPSKS_urwgs-slZ9" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2b7qdlteO-UKkvWwLoQbUL2BStFYTlksKmf9YhwkcSGuKJfPX" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRz44Fr75bU5GkxnBwDMFJlCmtQDBChd7uJ1vGUEee8vZ6XROxS" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcT0QY6_YaiQwJkXQCPXJ-i9KV0uOgAYPmdRknN0NBcIPN53TG_W" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkD4pkpo1-a0KQwTTknNxlCbDSTykcdEQhG1V8y1nhaSbX_ltfEnniXK6PJocYdRjnQsg&usqp=CAU" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSadwCdItplR0ePvsmNjAkoL6uRKH1ETucGFA&s" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRdgy-_akos-6CvrJ5Qs4MHjlgXwTuVN8ycLqrDDReHpXw960bj" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi7YcU16oCiFf5sc8YtR3fAGzyL24gZ2PCfmaeivfq28WI0Cv8bNIWkVXn9rmeWbXRGn4&usqp=CAU" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdQjc7C740e5otq_4M54J_jlupJa4-44TUug&s" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaAAP6P9CihCry9oiRdTOisW4aGRDEMafR_BQhR-sLbS6vXBNNFHxfQW8G93U3tz3ZWaE&usqp=CAU" className="rounded-xl w-[350px] h-[250px] object-cover" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbg2AhtWe4jMiw-aAqa5SaPWblNOMmlYqEBKlwP0WFKE8iHeXdI0ojaLldbgGTRBIw8JU&usqp=CAU" className="rounded-xl w-[350px] h-[250px] object-cover" />
        </div>
      </section>
    </main>
  );
}

export default Home;









