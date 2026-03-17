import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "ChatDesk AI",
    category: "Generative AI / Desktop App",
    tools: "Python, Tkinter, CustomTkinter, OpenAI API",
    image: "/images/chatdesk.png",
    link: "https://github.com/Harshalk2002/ChatDesk-AI",
  },
  {
    title: "GSU ChatBot",
    category: "AI Chatbot",
    tools: "Python, LLM, RAG, Generative AI",
    image: "/images/gsu-chatbot.png",
    link: "https://github.com/Harshalk2002/GENAI_003_PROJECT_02",
  },
  {
    title: "Credit Card Fraud Detection",
    category: "Machine Learning",
    tools: "Python, Scikit-learn, Imbalanced Datasets, ML Pipeline",
    image: "/images/fraud-detection.png",
    link: "https://github.com/Harshalk2002/Real-Time-Credit-Card-Fraud-Detection-using-Machine-Learning",
  },
  {
    title: "Image Based DL & RL",
    category: "Deep Learning & Reinforcement Learning",
    tools: "Python, TensorFlow, Reinforcement Learning",
    image: "/images/dl-rl.png",
    link: "https://github.com/Harshalk2002/Image-Based-DeepLearning-and-RL",
  },
  {
    title: "Super Store SQL Analysis",
    category: "Data Analysis",
    tools: "SQL, Business Analytics, Advanced Queries",
    image: "/images/superstore.png",
    link: "https://github.com/Harshalk2002/Super-store",
  },
  {
    title: "Diwali Sales Analysis",
    category: "Exploratory Data Analysis",
    tools: "Python, Pandas, Matplotlib, Seaborn",
    image: "/images/diwali-sales.png",
    link: "https://github.com/Harshalk2002/Diwali-Sales-Analysis",
  },
  {
    title: "Random Forest Time Series",
    category: "ML Forecasting",
    tools: "Python, Random Forest, Time Series, Feature Engineering",
    image: "/images/time-series.png",
    link: "https://github.com/Harshalk2002/Random-Forest-Time-Series-",
  },
  {
    title: "Chick-fil-A NLP Analysis",
    category: "Natural Language Processing",
    tools: "Python, NLP, Document Analysis",
    image: "/images/chickfila.png",
    link: "https://github.com/Harshalk2002/Chick-fil-A",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} link={project.link} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
