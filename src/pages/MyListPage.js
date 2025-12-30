import React, { useEffect, useState } from 'react';
import ContentRow from '../components/home/ContentRow';
import './MyListPage.css';

const LOCAL_KEY = 'moviflex_mylist';

const MyListPage = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const load = () => {
      const stored = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
      setItems(stored);
    };

    load();
    const handler = () => load();
    window.addEventListener('moviflex_mylist_updated', handler);
    return () => window.removeEventListener('moviflex_mylist_updated', handler);
  }, []);

  return (
    <div className="my-list-page">
      <div className="page-header">
        <h1>My List</h1>
        <p>Your liked videos and saved items</p>
      </div>
      <div className="content-section">
        {items && items.length > 0 ? (
          <ContentRow title="My List" items={items} />
        ) : (
          <p>You haven't added anything to your list yet. Click the ❤️ on any item to add it.</p>
        )}
      </div>
    </div>
  );
};

export default MyListPage;

