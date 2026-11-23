import { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import './CareerPage.css';

const paragraphs = (text) =>
  String(text || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

const JobOpening = ({ job }) => (
  <div className="job-opening">
    <h2 className="job-title">{job.title}</h2>
    {job.job_id && <p className="job-id">Job ID#: {job.job_id}</p>}
    {job.worksite && (
      <>
        <h3>Worksite:</h3>
        <p>{job.worksite}</p>
      </>
    )}
    {paragraphs(job.description).map((paragraph, index) => (
      <p key={index} className="job-text">{paragraph}</p>
    ))}
    {job.responsibilities && (
      <>
        <h3>Responsibilities:</h3>
        <p className="job-text">{job.responsibilities}</p>
      </>
    )}
    {job.requirements && (
      <>
        <h3>Requirements:</h3>
        <p className="job-text">{job.requirements}</p>
      </>
    )}
    <h3>To Apply:</h3>
    {job.apply_method === 'email' ? (
      <p>Email Resumes: <a href={`mailto:${job.apply_details}`}>{job.apply_details}</a></p>
    ) : (
      <p className="job-text">{job.apply_details}</p>
    )}
  </div>
);

const CareerPage = () => {
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from('careers')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('id', { ascending: true });
      if (cancelled) return;
      if (error) {
        console.error('Failed to load careers:', error.message || error);
        setStatus('error');
        return;
      }
      setJobs(data || []);
      setStatus('ready');
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="career-page bg-texture">
      <div className="container">
        <h1 className="career-heading">Careers</h1>
        <p className="career-intro">
          Dulles Geotechnical and Material Testing Services (DGMTS) is a growing company. We are always seeking talented individuals to join our team.
        </p>

        {status === 'loading' && <p className="career-intro">Loading job openings…</p>}
        {status === 'error' && (
          <p className="career-intro">We couldn&apos;t load job openings right now. Please try again shortly.</p>
        )}
        {status === 'ready' && jobs.length === 0 && (
          <p className="career-intro">There are no open positions at the moment. Please check back soon.</p>
        )}

        <div className="job-listings">
          {jobs.map((job) => (
            <JobOpening key={job.id} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CareerPage;
