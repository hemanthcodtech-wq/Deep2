import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import TextReveal from '../animations/TextReveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

const INDUSTRIES = [
  {
    name: 'Homes and Apartments',
    category: 'Residential',
    to: '/services/residential',
    image: '/images/services/res-2bhk.jpg',
  },
  {
    name: 'Offices and IT Parks',
    category: 'Commercial',
    to: '/services/commercial/office-cleaning',
    image: '/images/services/com-office.jpg',
  },
  {
    name: 'Factories and Warehouses',
    category: 'Industrial',
    to: '/services/industrial/warehouse-cleaning',
    image: '/images/services/ind-warehouse.jpg',
  },
  {
    name: 'Hospitals and Clinics',
    category: 'Healthcare',
    to: '/services/healthcare/hospital-cleaning',
    image: '/images/services/hlt-hospital.jpg',
  },
  {
    name: 'Hotels and Resorts',
    category: 'Hospitality',
    to: '/services/commercial/hotel-cleaning',
    image: '/images/services/com-hotel.jpg',
  },
  {
    name: 'Restaurants and Cafes',
    category: 'Food & Dining',
    to: '/services/commercial/restaurant-cafe-cleaning',
    image: '/images/services/com-restaurant.jpg',
  },
  {
    name: 'Schools and Colleges',
    category: 'Education',
    to: '/services/commercial/school-college-cleaning',
    image: '/images/services/com-school.jpg',
  },
  {
    name: 'Hostels and Coaching Centres',
    category: 'Campuses',
    to: '/services/commercial/hostel-coaching-cleaning',
    image: '/images/services/com-hostel.jpg',
  },
];

export default function IndustriesGridSection() {
  return (
    <section className="bg-[#F5F7FA] py-16 sm:py-24">
      <div className="container-prime">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              Industries We Serve
            </span>
            <TextReveal
              as="h2"
              mode="words"
              text="Dedicated Care Across Every Environment"
              className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]"
            />
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#268C08] hover:text-[#155D08]"
          >
            <span>View All Services</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => (
            <StaggerItem key={ind.name}>
              <Link
                to={ind.to}
                data-cursor="Explore"
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-[#E4E7EC] bg-[#061C35] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={ind.image}
                  alt={ind.name}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061C35]/90 via-[#061C35]/20 via-[45%] to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-5">
                  <div>
                    <span className="inline-block rounded-full bg-[#268C08]/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                      {ind.category}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-bold text-white sm:text-lg">
                      {ind.name}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-[#8CD923] group-hover:text-[#061C35]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
