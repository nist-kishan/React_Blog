import { useEffect, useState } from 'react';
import { useData } from '../useContext/DataContext';
import { useAuth } from '../useContext/AuthContext';
import SpatialCard from '../components/ui/SpatialCard';
import PageHero from '../components/ui/PageHero';
import {
  avatarClass,
  chipClass,
  dividerClass,
  eyebrowClass,
  fieldClass,
  labelClass,
  linkClass,
  messageBoxClass,
  pageStackClass,
  primaryButtonClass,
  secondaryButtonClass,
} from '../constants/theme';

export function CreateBlog() {
  const [selectedCountryCode, setSelectedCountryCode] = useState('IN');
  const [selectedImage, setSelectedImage] = useState('/images/male.jpg');
  const [countryName, setCountryName] = useState([]);
  const [blogCategories, setBlogCategories] = useState([]);
  const [message, setMessage] = useState('');
  const { setAllBlog } = useData();
  const { currentUser } = useAuth();

  useEffect(() => {
    fetch('./data/countryFlag.json')
      .then((response) => response.json())
      .then((data) => setCountryName(data))
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    fetch('./data/Category.json')
      .then((response) => response.json())
      .then((data) => setBlogCategories(data.categoryOption))
      .catch((error) => console.error(error));
  }, []);

  const handleImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (loadEvent) => setSelectedImage(loadEvent.target.result);
    reader.readAsDataURL(file);
  };

  const handleBlog = (event) => {
    event.preventDefault();
    const submittedData = new FormData(event.currentTarget);
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    const newBlog = {
      _id: `${Date.now()}`,
      heading: submittedData.get('heading'),
      description: submittedData.get('description'),
      category: submittedData.get('category'),
      content: submittedData.get('content'),
      date: formattedDate,
      readMore: 'https://example.com/top-10-travel-destinations-2025',
      author: {
        name: currentUser.name,
        email: currentUser.email,
        qualification: submittedData.get('qualification'),
        image: selectedImage,
        countryCode: selectedCountryCode,
      },
    };

    setAllBlog((blogs) => [newBlog, ...blogs]);
    setSelectedImage('/images/male.jpg');
    event.target.reset();
    setMessage('Blog added in this React session. Static JSON files are unchanged.');
  };

  return (
    <div className={pageStackClass}>
      <PageHero
        eyebrow="Author workspace"
        title="Publish a new story."
        description="Fill in the details below. Your post appears immediately in the session library."
      />

      <SpatialCard className="mx-auto max-w-4xl p-8 sm:p-10">
        <form encType="multipart/form-data" onSubmit={handleBlog}>
          <div className="mb-6 grid gap-8 md:grid-cols-[1fr_240px]">
            <div className="grid gap-5">
              <div className={chipClass}>
                <p className={eyebrowClass}>Posting as</p>
                <strong className="text-[var(--color-ink)]">{currentUser.name}</strong>
                <span className="text-muted">
                  {currentUser.email} · {currentUser.role}
                </span>
              </div>

              <div>
                <label className={labelClass}>Qualification</label>
                <input className={`${fieldClass} mt-1`} type="text" name="qualification" placeholder="Your qualification" required />
              </div>

              <div>
                <label className={labelClass}>Country</label>
                <div className="mt-1 flex items-center gap-3">
                  <img
                    src={`https://flagsapi.com/${selectedCountryCode}/flat/64.png`}
                    alt="Country flag"
                    className="h-10 w-10 object-contain"
                  />
                  <select
                    className={fieldClass}
                    value={selectedCountryCode}
                    onChange={(event) => setSelectedCountryCode(event.target.value)}
                  >
                    {Object.values(countryName).map((country) => (
                      <option key={country.code} value={country.code}>{country.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className={`rounded-2xl border ${dividerClass} p-6 text-center`}>
              <img
                src={selectedImage}
                alt="Profile"
                className={`${avatarClass} mx-auto mb-5 h-28 w-28`}
              />
              <label htmlFor="upload" className={`${secondaryButtonClass} cursor-pointer`}>Upload Image</label>
              <input className="hidden" type="file" id="upload" name="image" accept="image/*" onChange={handleImage} />
            </div>
          </div>

          <div className="grid gap-5">
            <div>
              <label className={labelClass}>Category</label>
              <select className={`${fieldClass} mt-1`} name="category" required>
                {blogCategories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Heading of Your Blog</label>
              <textarea className={`${fieldClass} mt-1 min-h-16`} name="heading" placeholder="Heading" maxLength="150" required />
            </div>

            <div>
              <label className={labelClass}>Description</label>
              <textarea className={`${fieldClass} mt-1 min-h-28`} name="description" placeholder="Short description" maxLength="300" required />
            </div>

            <div>
              <label className={labelClass}>Content</label>
              <textarea className={`${fieldClass} mt-1 min-h-56`} name="content" placeholder="Full blog content" required />
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            <label className={`flex items-start gap-3 ${labelClass}`}>
              <input className="mt-1 accent-[var(--color-forest)]" type="checkbox" required />
              <span>Please read the <a className={linkClass} href="/rules">terms and conditions</a> before posting.</span>
            </label>
            <label className={`flex items-start gap-3 ${labelClass}`}>
              <input className="mt-1 accent-[var(--color-forest)]" type="checkbox" required />
              <span>Confirm you want to publish this blog.</span>
            </label>
            {message && <p className={messageBoxClass}>{message}</p>}
            <button className={primaryButtonClass} type="submit">Post</button>
          </div>
        </form>
      </SpatialCard>
    </div>
  );
}
