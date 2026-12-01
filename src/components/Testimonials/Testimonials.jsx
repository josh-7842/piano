import React from 'react';

const Testimonials = () => {
  const leftReviews = [
    {
      name: 'Craig Spence',
      text: 'Our son Findlay has been going to Gordon for a couple of months and he absolutely loves it. Gordon is top class, very patient and has a great manner and method of teaching. Highly recommend him to anyone who wants to learn guitar!!!',
    },
    {
      name: 'Carl Ward',
      text: "Gordon is first and foremost a really nice guy and his enthusiasm for the guitar is infectious. He is very patient and explains everything so clearly that even after only a few lessons I can hear progress and I'm excited at what may be possible! I wouldn't hesitate recommending Gordon's lessons to anybody",
    },
    {
      name: 'Ryan Boyd',
      text: 'My son Ewan has been attending Gordons lessons for a while now and is really enjoying them. Ewan prefers the one-to-one approach that has really helped his understanding and knowledge. Gordons style is relaxed and friendly this has put Ewan at ease, he was attending group sessions before and felt a bit lost amongst the group. He now comes out of his lessons with a smile on his face. Highly recommended',
    },
    
  ];

  const rightReviews = [
    {
      name: 'Bryan Leach',
      text: 'Gordon’s guitar lessons are one of the best I have encountered, he is extremely patient, very knowledgeable and has a practical way of teaching at all levels, a very competent musician. There is nothing Gordon will not do to advance a students progress. Would highly recommend Gordon as your number one tutor.',
    },
    {
      name: 'Kirsty Penman',
      text: 'Really enjoy my lessons with Gordon, he is extremely knowledgeable and patient and has helped me build up confidence in playing and understanding music. I would definitely recommend lessons with Gordon to beginners or anyone looking to start playing guitar again, always a good laugh too!',
    },
   
  ];

  return (
    <div className="bg-light py-5">
      <div className="container">
        <h1 className="test text-center mb-4">TESTIMONIALS</h1>
        <div className="row g-4">
          <div className="col-12 col-md-6">
            {leftReviews.map((rev, i) => (
              <div className="bg-white p-3 p-md-4 rounded-3 shadow-sm mb-3" key={i}>
                <h2 className="h4">{rev.name}</h2>
                <p className="mb-0">{rev.text}</p>
              </div>
            ))}
          </div>
          <div className="col-12 col-md-6">
            {rightReviews.map((rev, i) => (
              <div className="bg-white p-3 p-md-4 rounded-3 shadow-sm mb-3" key={i}>
                <h2 className="h4">{rev.name}</h2>
                <p className="mb-0">{rev.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;