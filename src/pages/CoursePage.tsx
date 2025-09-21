import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Award, CheckCircle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CoursePage = () => {
  const { courseId } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const courses = {
    'nr-06': {
      title: "NR-06 - Equipamento de Proteção Individual",
      image: "https://i.ibb.co/3mqq5896/NR-06.png",
      duration: "2 horas",
      certificate: "Certificado válido",
      description: "O curso NR-06 capacita os participantes sobre o uso correto de Equipamentos de Proteção Individual (EPIs), abordando desde a seleção adequada até a manutenção e conservação dos equipamentos.",
      objectives: [
        "Conhecer os tipos de EPIs e suas aplicações",
        "Compreender a importância do uso correto dos EPIs",
        "Aprender sobre conservação e manutenção dos equipamentos",
        "Identificar situações de risco que exigem o uso de EPIs",
        "Conhecer as responsabilidades do empregador e empregado"
      ]
    },
    'gerenciamento-riscos': {
      title: "Treinamento Gerenciamento e Análise de Riscos",
      image: "https://i.ibb.co/WNxr90r1/Curso-Treinamento-Gerenciamento-e-An-lise-de-Riscos.png",
      duration: "4 horas",
      certificate: "Certificado válido",
      description: "Curso completo sobre identificação, análise e gerenciamento de riscos ocupacionais, capacitando profissionais para implementar sistemas eficazes de gestão de segurança.",
      objectives: [
        "Identificar e classificar riscos ocupacionais",
        "Aplicar metodologias de análise de riscos",
        "Desenvolver planos de controle e mitigação",
        "Implementar sistemas de gestão de riscos",
        "Monitorar e avaliar a eficácia das medidas adotadas"
      ]
    }
  };

  const course = courses[courseId as keyof typeof courses];

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Curso não encontrado</h1>
          <Link to="/" className="text-[#16b79b] hover:text-[#006f5c]">
            Voltar para o início
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-96 overflow-hidden bg-gradient-to-br from-[#006f5c] to-[#004d42]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {course.title}
              </h1>
              <div className="flex items-center justify-center space-x-6 text-white/80">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5" />
                  <span>{course.certificate}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4">
            <Link 
              to="/" 
              className="inline-flex items-center text-[#16b79b] hover:text-[#006f5c] mb-8 transition-colors duration-200"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar para o início
            </Link>

            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                {/* Course Image */}
                <div className="mb-8">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-56 mx-auto"
                  />
                </div>

                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-[#006f5c] mb-4">Sobre o Curso</h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#006f5c] mb-4">Objetivos</h3>
                  <ul className="space-y-3">
                    {course.objectives.map((objective, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-[#16b79b] mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
                  <h3 className="text-xl font-bold text-[#006f5c] mb-4">Informações do Curso</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-[#16b79b]" />
                      <div>
                        <div className="font-semibold text-gray-800">Duração</div>
                        <div className="text-gray-600">{course.duration}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Award className="w-5 h-5 text-[#16b79b]" />
                      <div>
                        <div className="font-semibold text-gray-800">Certificação</div>
                        <div className="text-gray-600">{course.certificate}</div>
                      </div>
                    </div>
                  </div>

                  <a 
                    href={courseId === 'nr-06' ? "https://pay.kiwify.com.br/bKjDVR0" : "https://pay.kiwify.com.br/bjSOk27"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#16b79b] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#14a085] transition-colors duration-200 text-center block"
                  >
                    Fazer Inscrição
                  </a>
                </div>
              </div>
            </div>

            {/* Informações da Professora */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="bg-[#006f5c]/5 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-[#006f5c] mb-4">
                  Sobre a Professora
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  A professora e fundadora da empresa Claudia Gelenski Pelaio, possui vasta experiência em Saúde e Segurança do Trabalho, Meio ambiente e qualidade. Formada em Pedagogia, Técnica Segurança do Trabalho, Engenheira Ambiental e de Segurança do trabalho.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default CoursePage;