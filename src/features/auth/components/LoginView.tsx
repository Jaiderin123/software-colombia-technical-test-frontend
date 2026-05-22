import { LoginForm } from './LoginForm';
import companyLogo from '@/assets/CompanyLogo.png';

export function LoginView() {
  return (
    <div className="flex min-h-screen">
      {/* Left column — form */}
      <div className="flex w-full flex-col items-center justify-center bg-[#0f1117] px-8 md:w-1/2 md:px-16">
        <LoginForm />
      </div>

      {/* Right column — decorative, hidden on mobile */}
      <div className="relative hidden w-1/2 flex-col items-center justify-center overflow-hidden border-l border-[#2a2d3e] bg-[#1a1d27] md:flex">
        {/* Central decorative sphere */}
        <div
          className="h-[200px] w-[200px] rounded-full shadow-[0_0_60px_rgba(79,110,247,0.2)]"
          style={{
            background: 'radial-gradient(circle, #4f6ef7, #1a1d27)',
          }}
        />

        {/* Subtle vertical decorative lines */}
        <div
          className="absolute top-1/2 left-1/2 h-[120px] w-[1px] -translate-x-32 -translate-y-1/2"
          style={{
            background: 'linear-gradient(to bottom, transparent, rgba(79, 110, 247, 0.3), transparent)',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 h-[120px] w-[1px] translate-x-32 -translate-y-1/2"
          style={{
            background: 'linear-gradient(to bottom, transparent, rgba(79, 110, 247, 0.3), transparent)',
          }}
        />

        {/* Small decorative dots */}
        <div className="absolute top-[25%] left-[20%] h-2 w-2 rounded-full bg-[#4f6ef7]/40" />
        <div className="absolute top-[40%] right-[15%] h-1.5 w-1.5 rounded-full bg-[#4f6ef7]/40" />
        <div className="absolute bottom-[35%] left-[30%] h-2 w-2 rounded-full bg-[#4f6ef7]/40" />
        <div className="absolute bottom-[20%] right-[25%] h-1.5 w-1.5 rounded-full bg-[#4f6ef7]/40" />

        {/* Company logo relocated to the bottom */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-center">
          <img 
            src={companyLogo}
            alt="Software Colombia"
            className="w-50 object-contain opacity-80"
          />
        </div>
      </div>
    </div>
  );
}
