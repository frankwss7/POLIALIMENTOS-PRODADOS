import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { ChevronLeft, ChevronRight, Phone, MessageCircle, Mail, Globe, BarChart3, MapPin, Users, TrendingUp } from 'lucide-react'
import './App.css'

const slides = [
  {
    id: 1,
    type: 'title',
    title: 'Mercado de Frango no Piauí',
    subtitle: 'Quadro Resumo dos Pontos de Venda (PDVs)',
    background: 'bg-gradient-to-br from-yellow-400 to-orange-500'
  },
  {
    id: 2,
    type: 'content',
    title: 'Resumo Geral dos PDVs',
    content: 'Este relatório apresenta uma análise detalhada dos pontos de venda de frango no Piauí, focando em oportunidades de crescimento e desafios de mercado.',
    stats: [
      { label: 'Total de PDVs Analisados', value: '150', icon: MapPin },
      { label: 'Crescimento Anual Estimado', value: '+12%', icon: TrendingUp }
    ]
  },
  {
    id: 3,
    type: 'content',
    title: 'Distribuição Geográfica',
    content: 'A maioria dos PDVs está concentrada nas grandes cidades, com potencial inexplorado em áreas rurais e municípios menores.',
    highlights: [
      'Concentração em centros urbanos',
      'Oportunidades em áreas rurais',
      'Expansão para municípios menores'
    ]
  },
  {
    id: 4,
    type: 'content',
    title: 'Canais de Venda',
    content: 'Supermercados e açougues dominam, mas o e-commerce e serviços de entrega mostram crescimento acelerado.',
    channels: [
      { name: 'Supermercados', percentage: 60, color: 'bg-blue-500' },
      { name: 'Açougues', percentage: 25, color: 'bg-green-500' },
      { name: 'Feiras Livres', percentage: 10, color: 'bg-yellow-500' },
      { name: 'Online/Delivery', percentage: 5, color: 'bg-purple-500' }
    ]
  },
  {
    id: 5,
    type: 'content',
    title: 'Perfil do Consumidor',
    content: 'Consumidores buscam preço, qualidade e conveniência. Há uma crescente demanda por produtos orgânicos e sustentáveis.',
    stats: [
      { label: 'Idade Média', value: '35 anos', icon: Users },
      { label: 'Renda Média Familiar', value: 'R$ 4.500', icon: BarChart3 }
    ]
  },
  {
    id: 6,
    type: 'content',
    title: 'Desafios e Oportunidades',
    content: 'Principais desafios incluem a logística e a concorrência. Oportunidades residem na expansão para novos mercados e na diversificação de produtos.',
    challenges: [
      'Logística',
      'Concorrência',
      'Flutuação de Preços'
    ],
    opportunities: [
      'Novos Mercados',
      'Produtos de Valor Agregado',
      'Parcerias Estratégicas'
    ]
  },
  {
    id: 7,
    type: 'content',
    title: 'Recomendações Estratégicas',
    content: 'Sugere-se investir em canais de distribuição digital, programas de fidelidade e marketing regionalizado.',
    recommendations: [
      'Otimizar Logística e Distribuição',
      'Desenvolver Plataformas Online',
      'Focar em Nichos de Mercado (ex: orgânicos)',
      'Fortalecer Relação com Produtores Locais'
    ]
  },
  {
    id: 8,
    type: 'content',
    title: 'Conclusão',
    content: 'O mercado de frango no Piauí apresenta um cenário promissor com desafios superáveis através de estratégias bem definidas e inovação contínua.',
    conclusion: 'A Prodados está pronta para auxiliar sua empresa a navegar neste mercado e alcançar o sucesso.'
  },
  {
    id: 9,
    type: 'contact',
    title: 'Entre em Contato',
    subtitle: 'Para mais informações e consultoria especializada:',
    background: 'bg-gradient-to-br from-blue-600 to-blue-800'
  }
]

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const slide = slides[currentSlide]

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-lg font-bold">
                PRODADOS
              </div>
              <span className="text-gray-600">Informação, Ação e Transformação</span>
            </div>
            <div className="text-sm text-gray-500">
              {currentSlide + 1} / {slides.length}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-6xl">
          {/* Slide Content */}
          <Card className={`min-h-[600px] ${slide.background || 'bg-white'} border-0 shadow-2xl`}>
            <CardContent className="p-12 h-full flex flex-col justify-center">
              {slide.type === 'title' && (
                <div className="text-center text-white">
                  <h1 className="text-6xl font-bold mb-6">{slide.title}</h1>
                  <h2 className="text-2xl mb-12 opacity-90">{slide.subtitle}</h2>
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 inline-block">
                    <div className="text-4xl font-bold text-white mb-2">PRODADOS</div>
                    <div className="text-lg opacity-90">INFORMAÇÃO, AÇÃO E TRANSFORMAÇÃO</div>
                  </div>
                </div>
              )}

              {slide.type === 'content' && (
                <div>
                  <h2 className="text-4xl font-bold mb-8 text-gray-800">{slide.title}</h2>
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed">{slide.content}</p>

                  {slide.stats && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      {slide.stats.map((stat, index) => (
                        <Card key={index} className="bg-gray-50 border-l-4 border-l-orange-500">
                          <CardContent className="p-6 flex items-center space-x-4">
                            <stat.icon className="h-8 w-8 text-orange-500" />
                            <div>
                              <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                              <div className="text-2xl font-bold text-orange-600">{stat.value}</div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  {slide.channels && (
                    <div className="space-y-4">
                      {slide.channels.map((channel, index) => (
                        <div key={index} className="flex items-center space-x-4">
                          <div className="w-32 text-sm font-medium">{channel.name}</div>
                          <div className="flex-1 bg-gray-200 rounded-full h-4 relative">
                            <div 
                              className={`${channel.color} h-4 rounded-full transition-all duration-1000 ease-out`}
                              style={{ width: `${channel.percentage}%` }}
                            ></div>
                          </div>
                          <div className="w-12 text-sm font-bold">{channel.percentage}%</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {slide.highlights && (
                    <ul className="space-y-3">
                      {slide.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                          <span className="text-lg">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {slide.challenges && slide.opportunities && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-xl font-bold mb-4 text-red-600">Desafios</h3>
                        <ul className="space-y-2">
                          {slide.challenges.map((challenge, index) => (
                            <li key={index} className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                              <span>{challenge}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-4 text-green-600">Oportunidades</h3>
                        <ul className="space-y-2">
                          {slide.opportunities.map((opportunity, index) => (
                            <li key={index} className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span>{opportunity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {slide.recommendations && (
                    <ul className="space-y-3">
                      {slide.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-lg">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {slide.conclusion && (
                    <div className="mt-8 p-6 bg-blue-50 rounded-lg border-l-4 border-l-blue-500">
                      <p className="text-lg font-medium text-blue-800">{slide.conclusion}</p>
                    </div>
                  )}
                </div>
              )}

              {slide.type === 'contact' && (
                <div className="text-center text-white">
                  <h2 className="text-5xl font-bold mb-6">{slide.title}</h2>
                  <p className="text-xl mb-12 opacity-90">{slide.subtitle}</p>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
                    <div className="text-3xl font-bold mb-8">PRODADOS</div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg">
                      <div className="flex items-center justify-center space-x-3">
                        <Phone className="h-6 w-6" />
                        <span>(85) 3261-3444</span>
                      </div>
                      <div className="flex items-center justify-center space-x-3">
                        <MessageCircle className="h-6 w-6" />
                        <span>(85) 98136-2242</span>
                      </div>
                      <div className="flex items-center justify-center space-x-3">
                        <Mail className="h-6 w-6" />
                        <span>contato@prodados.com.br</span>
                      </div>
                      <div className="flex items-center justify-center space-x-3">
                        <Globe className="h-6 w-6" />
                        <span>www.prodados.com.br</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Navigation */}
      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="flex items-center space-x-2"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Anterior</span>
            </Button>

            <div className="flex space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-orange-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <Button 
              variant="outline" 
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="flex items-center space-x-2"
            >
              <span>Próximo</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

