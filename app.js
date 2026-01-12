const { useState } = React;
const { Calendar, Clock, MapPin, Phone, Mail, User, MessageSquare, Check, X, Smile, Award, Heart, Shield } = lucide;

// ⚠️ IMPORTANTE: Substitua com suas credenciais do Supabase
const SUPABASE_URL = 'https://ecvpxrpmzomtihzhbioo.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_m02__d-koXhWxtz0N-zcRA__4xHiUfy';

const DentistWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    data: '',
    horario: '',
    tratamento: '',
    mensagem: ''
  });
  const [submitStatus, setSubmitStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 📸 URLs das imagens - SUBSTITUA com suas próprias imagens
  const images = {
    hero: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200&q=80',
    dentist: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80',
    clinic1: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80',
    clinic2: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80',
    clinic3: 'https://images.unsplash.com/photo-1629909615957-be38b9e355dc?w=600&q=80'
  };

  const horarios = [
    '08:00', '09:00', '10:00', '11:00',
    '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const tratamentos = [
    'Limpeza',
    'Clareamento',
    'Restauração',
    'Canal',
    'Extração',
    'Prótese',
    'Implante',
    'Ortodontia',
    'Outro'
  ];

  const diferenciais = [
    { icon: Award, title: 'Excelência', desc: 'Formação em instituições renomadas' },
    { icon: Heart, title: 'Cuidado', desc: 'Atendimento humanizado e acolhedor' },
    { icon: Shield, title: 'Segurança', desc: 'Protocolos rigorosos de biossegurança' },
    { icon: Smile, title: 'Resultados', desc: 'Sorrisos transformados com naturalidade' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.nome || !formData.telefone || !formData.email || !formData.data || !formData.horario || !formData.tratamento) {
      setSubmitStatus('validation');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/agendamentos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          nome: '',
          telefone: '',
          email: '',
          data: '',
          horario: '',
          tratamento: '',
          mensagem: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Erro ao enviar:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderHome = () => (
    React.createElement('div', { className: 'space-y-16' },
      // Hero com Imagem
      React.createElement('section', { className: 'relative h-96 md:h-[500px] rounded-3xl overflow-hidden' },
        React.createElement('img', { 
          src: images.hero, 
          alt: 'Consultório odontológico',
          className: 'w-full h-full object-cover'
        }),
        React.createElement('div', { className: 'absolute inset-0 bg-gradient-to-r from-teal-900/90 to-cyan-900/70 flex items-center justify-center' },
          React.createElement('div', { className: 'max-w-4xl mx-auto text-center px-6' },
            React.createElement('h1', { className: 'text-5xl md:text-6xl font-bold mb-4 text-white' }, 'Dra. Camile Rocca'),
            React.createElement('p', { className: 'text-2xl md:text-3xl mb-8 text-white' }, 'Cirurgiã-Dentista'),
            React.createElement('p', { className: 'text-xl mb-8 text-white/90' }, 'Cuidando do seu sorriso com excelência e carinho'),
            React.createElement('button', {
              onClick: () => setCurrentPage('agendamento'),
              className: 'bg-white text-teal-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition transform hover:scale-105 shadow-lg'
            }, 'Agende sua consulta')
          )
        )
      ),
      
      // Sobre com Foto
      React.createElement('section', { className: 'max-w-6xl mx-auto px-6' },
        React.createElement('h2', { className: 'text-4xl font-bold text-gray-800 mb-12 text-center' }, 'Sobre a Dra. Camile'),
        React.createElement('div', { className: 'grid md:grid-cols-2 gap-12 items-center' },
          React.createElement('div', { className: 'order-2 md:order-1' },
            React.createElement('div', { className: 'bg-white p-8 rounded-2xl shadow-lg' },
              React.createElement('p', { className: 'text-gray-700 leading-relaxed mb-4 text-lg' },
                'Com anos de experiência em odontologia, a Dra. Camile Rocca se dedica a proporcionar tratamentos personalizados e de alta qualidade para cada paciente.'
              ),
              React.createElement('p', { className: 'text-gray-700 leading-relaxed text-lg' },
                'Formada pela USP, com especializações em estética dental e implantodontia, busca sempre as técnicas mais modernas para garantir o melhor resultado e conforto durante os procedimentos.'
              )
            )
          ),
          React.createElement('div', { className: 'order-1 md:order-2' },
            React.createElement('img', {
              src: images.dentist,
              alt: 'Dra. Camile Rocca',
              className: 'w-full h-96 object-cover rounded-2xl shadow-2xl'
            })
          )
        )
      ),

      // Diferenciais
      React.createElement('section', { className: 'max-w-6xl mx-auto px-6' },
        React.createElement('h2', { className: 'text-4xl font-bold text-gray-800 mb-12 text-center' }, 'Nossos Diferenciais'),
        React.createElement('div', { className: 'grid md:grid-cols-4 gap-6' },
          diferenciais.map((item, idx) => 
            React.createElement('div', { key: idx, className: 'bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-center' },
              React.createElement('div', { className: 'w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4' },
                React.createElement(item.icon, { className: 'text-teal-600', size: 32 })
              ),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-800 mb-2' }, item.title),
              React.createElement('p', { className: 'text-gray-600' }, item.desc)
            )
          )
        )
      ),

      // Serviços
      React.createElement('section', { className: 'max-w-6xl mx-auto px-6' },
        React.createElement('h2', { className: 'text-4xl font-bold text-gray-800 mb-12 text-center' }, 'Serviços'),
        React.createElement('div', { className: 'grid md:grid-cols-3 gap-6' },
          tratamentos.slice(0, 6).map((tratamento, idx) =>
            React.createElement('div', { key: idx, className: 'bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition hover:scale-105 duration-300' },
              React.createElement('div', { className: 'w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-4' },
                React.createElement(Check, { className: 'text-teal-600', size: 24 })
              ),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-800 mb-2' }, tratamento),
              React.createElement('p', { className: 'text-gray-600' }, 'Tratamento especializado com tecnologia de ponta')
            )
          )
        )
      ),

      // Galeria do Consultório
      React.createElement('section', { className: 'max-w-6xl mx-auto px-6' },
        React.createElement('h2', { className: 'text-4xl font-bold text-gray-800 mb-12 text-center' }, 'Nosso Consultório'),
        React.createElement('div', { className: 'grid md:grid-cols-3 gap-6' },
          React.createElement('img', {
            src: images.clinic1,
            alt: 'Consultório 1',
            className: 'w-full h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition duration-300'
          }),
          React.createElement('img', {
            src: images.clinic2,
            alt: 'Consultório 2',
            className: 'w-full h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition duration-300'
          }),
          React.createElement('img', {
            src: images.clinic3,
            alt: 'Consultório 3',
            className: 'w-full h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition duration-300'
          })
        )
      ),

      // Contato
      React.createElement('section', { className: 'max-w-4xl mx-auto px-6' },
        React.createElement('h2', { className: 'text-4xl font-bold text-gray-800 mb-8 text-center' }, 'Entre em Contato'),
        React.createElement('div', { className: 'bg-gradient-to-br from-teal-50 to-cyan-50 p-8 rounded-2xl shadow-lg space-y-4' },
          React.createElement('div', { className: 'flex items-center space-x-4 bg-white p-4 rounded-lg' },
            React.createElement('div', { className: 'bg-teal-100 p-3 rounded-full' },
              React.createElement(Phone, { className: 'text-teal-600', size: 24 })
            ),
            React.createElement('span', { className: 'text-gray-700 text-lg' }, '(11) 9 9999-9999')
          ),
          React.createElement('div', { className: 'flex items-center space-x-4 bg-white p-4 rounded-lg' },
            React.createElement('div', { className: 'bg-teal-100 p-3 rounded-full' },
              React.createElement(Mail, { className: 'text-teal-600', size: 24 })
            ),
            React.createElement('span', { className: 'text-gray-700 text-lg' }, 'contato@camilerocca.com.br')
          ),
          React.createElement('div', { className: 'flex items-center space-x-4 bg-white p-4 rounded-lg' },
            React.createElement('div', { className: 'bg-teal-100 p-3 rounded-full' },
              React.createElement(MapPin, { className: 'text-teal-600', size: 24 })
            ),
            React.createElement('span', { className: 'text-gray-700 text-lg' }, 'Av. Paulista, 1000 - São Paulo, SP')
          )
        )
      )
    )
  );

  const renderAgendamento = () => (
    React.createElement('div', { className: 'max-w-2xl mx-auto px-6' },
      React.createElement('button', {
        onClick: () => setCurrentPage('home'),
        className: 'mb-6 text-teal-600 hover:text-teal-700 flex items-center space-x-2 font-medium'
      }, '← Voltar'),

      React.createElement('div', { className: 'bg-white p-8 rounded-2xl shadow-xl' },
        React.createElement('h2', { className: 'text-3xl font-bold text-gray-800 mb-6 text-center' }, 'Agendar Consulta'),
        
        submitStatus === 'success' && React.createElement('div', { className: 'mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center' },
          React.createElement(Check, { className: 'mr-2', size: 20 }),
          React.createElement('span', null, 'Agendamento enviado com sucesso! Entraremos em contato em breve.')
        ),

        submitStatus === 'error' && React.createElement('div', { className: 'mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center' },
          React.createElement(X, { className: 'mr-2', size: 20 }),
          React.createElement('span', null, 'Erro ao enviar. Por favor, tente novamente ou entre em contato por telefone.')
        ),

        submitStatus === 'validation' && React.createElement('div', { className: 'mb-6 p-4 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded-lg flex items-center' },
          React.createElement(X, { className: 'mr-2', size: 20 }),
          React.createElement('span', null, 'Por favor, preencha todos os campos obrigatórios.')
        ),

        React.createElement('div', { className: 'space-y-6' },
          // Nome
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-gray-700 font-medium mb-2' },
              React.createElement(User, { className: 'inline mr-2', size: 18 }),
              'Nome completo *'
            ),
            React.createElement('input', {
              type: 'text',
              name: 'nome',
              value: formData.nome,
              onChange: handleInputChange,
              className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent',
              placeholder: 'Seu nome completo'
            })
          ),

          // Telefone
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-gray-700 font-medium mb-2' },
              React.createElement(Phone, { className: 'inline mr-2', size: 18 }),
              'Telefone *'
            ),
            React.createElement('input', {
              type: 'tel',
              name: 'telefone',
              value: formData.telefone,
              onChange: handleInputChange,
              className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent',
              placeholder: '(11) 9 9999-9999'
            })
          ),

          // Email
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-gray-700 font-medium mb-2' },
              React.createElement(Mail, { className: 'inline mr-2', size: 18 }),
              'E-mail *'
            ),
            React.createElement('input', {
              type: 'email',
              name: 'email',
              value: formData.email,
              onChange: handleInputChange,
              className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent',
              placeholder: 'seu@email.com'
            })
          ),

          // Data
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-gray-700 font-medium mb-2' },
              React.createElement(Calendar, { className: 'inline mr-2', size: 18 }),
              'Data preferencial *'
            ),
            React.createElement('input', {
              type: 'date',
              name: 'data',
              value: formData.data,
              onChange: handleInputChange,
              min: new Date().toISOString().split('T')[0],
              className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent'
            })
          ),

          // Horário
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-gray-700 font-medium mb-2' },
              React.createElement(Clock, { className: 'inline mr-2', size: 18 }),
              'Horário preferencial *'
            ),
            React.createElement('select', {
              name: 'horario',
              value: formData.horario,
              onChange: handleInputChange,
              className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent'
            },
              React.createElement('option', { value: '' }, 'Selecione um horário'),
              horarios.map(h => React.createElement('option', { key: h, value: h }, h))
            )
          ),

          // Tratamento
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-gray-700 font-medium mb-2' }, 'Tipo de tratamento *'),
            React.createElement('select', {
              name: 'tratamento',
              value: formData.tratamento,
              onChange: handleInputChange,
              className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent'
            },
              React.createElement('option', { value: '' }, 'Selecione o tratamento'),
              tratamentos.map(t => React.createElement('option', { key: t, value: t }, t))
            )
          ),

          // Mensagem
          React.createElement('div', null,
            React.createElement('label', { className: 'block text-gray-700 font-medium mb-2' },
              React.createElement(MessageSquare, { className: 'inline mr-2', size: 18 }),
              'Mensagem (opcional)'
            ),
            React.createElement('textarea', {
              name: 'mensagem',
              value: formData.mensagem,
              onChange: handleInputChange,
              rows: 4,
              className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent',
              placeholder: 'Conte-nos mais sobre sua necessidade...'
            })
          ),

          // Botão
          React.createElement('button', {
            onClick: handleSubmit,
            disabled: isSubmitting,
            className: 'w-full bg-teal-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-teal-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg'
          }, isSubmitting ? 'Enviando...' : 'Confirmar Agendamento'),

          React.createElement('p', { className: 'text-sm text-gray-600 text-center' },
            '* Campos obrigatórios. Entraremos em contato para confirmar sua consulta.'
          )
        )
      )
    )
  );

  return React.createElement('div', { className: 'min-h-screen bg-gradient-to-br from-gray-50 to-teal-50' },
    // Header
    React.createElement('header', { className: 'bg-white shadow-md sticky top-0 z-50' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-6 py-4' },
        React.createElement('div', { className: 'flex justify-between items-center' },
          React.createElement('h1', {
            className: 'text-2xl font-bold text-teal-600 cursor-pointer flex items-center',
            onClick: () => setCurrentPage('home')
          },
            React.createElement(Smile, { className: 'mr-2', size: 28 }),
            'Dra. Camile Rocca'
          ),
          React.createElement('nav', { className: 'space-x-6' },
            React.createElement('button', {
              onClick: () => setCurrentPage('home'),
              className: `font-medium transition ${currentPage === 'home' ? 'text-teal-600' : 'text-gray-600 hover:text-teal-600'}`
            }, 'Home'),
            React.createElement('button', {
              onClick: () => setCurrentPage('agendamento'),
              className: `font-medium transition ${currentPage === 'agendamento' ? 'text-teal-600' : 'text-gray-600 hover:text-teal-600'}`
            }, 'Agendamento')
          )
        )
      )
    ),

    // Content
    React.createElement('main', { className: 'py-12' },
      currentPage === 'home' ? renderHome() : renderAgendamento()
    ),

    // Footer
    React.createElement('footer', { className: 'bg-gray-800 text-white py-8 mt-16' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-6 text-center' },
        React.createElement('p', { className: 'text-gray-300' }, '© 2026 Dra. Camile Rocca - Todos os direitos reservados'),
        React.createElement('p', { className: 'text-gray-400 text-sm mt-2' }, 'CRO-SP 12345')
      )
    )
  );
};

// Renderizar o app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(DentistWebsite));
