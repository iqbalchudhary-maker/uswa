import React from 'react'

const 


page = () => {
  return (
    <div>
      <figure className="bg-red-200 rounded-xl p-8">
  <img className="w-32 h-32 rounded-full mx-auto" src="/logo.jpeg" alt="" width="584" height="712"/>
  <div className="pt-6 text-center space-y-4">
    <blockquote>
      <p className="text-lg font-semibold">
        “Uswa College Bhowana is a reputable educational institution committed to academic excellence.
<br />
The college provides a disciplined, supportive, and student-friendly learning environment.

<br />
Experienced and dedicated teachers focus on both academic and moral development of students.

<br />.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-cyan-600">
        Ghulam Abbas Bhatti
      </div>
      <div className="text-gray-500">
        Staff Member, PAIB
      </div>
    </figcaption>
  </div>
</figure>

<br />
<p className="text-xl font-bold underline decoration-red-700 text-red-600 text-center">
        “Coming Events of Uswa College Bhowana.”
      </p>
      <br />
<div className="flex justify-center gap-10 bg-sky-200 rounded-xl p-8">
  <br />

<div className="relative text-center">
    <h3 className="absolute -top-6 left-1/2 -translate-x-1/2 text-blue-600 font-bold">
      Event 1
    </h3>
    <img className="w-32 h-32" src="/result.jpeg" alt="Event 1" />
  </div>

  
  
  <div className="relative text-center">
    <h3 className="absolute -top-6 left-1/2 -translate-x-1/2 text-green-600 font-bold">
      Event 2
    </h3>
    <img className="w-32 h-32 rounded-full" src="/logo.jpeg" alt="Event 2" />
  </div>
   <div className="relative text-center">
    <h3 className="absolute -top-6 left-1/2 -translate-x-1/2 text-sky-600 font-bold">
      Event 3
    </h3>
    <img className="w-32 h-32" src="/pic.jpg" alt="Event 3" />
  </div>
    <div className="relative text-center">
    <h3 className="absolute -top-6 left-1/2 -translate-x-1/2 text-black-600 font-bold">
      Event 4
    </h3>
    <img className="w-32 h-32 rounded-full" src="/such ki goonj 1.jpeg" alt="Event 4" />
  </div>
</div>



      </div>
  
  

)
}

export default page