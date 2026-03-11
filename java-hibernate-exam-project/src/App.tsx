import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { FileCode2, Copy, Check, Terminal, FileJson, Database, Download } from 'lucide-react';

const files = [
  {
    id: 'product',
    name: 'Product.java',
    path: 'src/main/java/com/klef/fsad/exam/Product.java',
    language: 'java',
    icon: <FileCode2 className="w-4 h-4 text-blue-400" />,
    code: `package com.klef.fsad.exam;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;
import javax.persistence.Temporal;
import javax.persistence.TemporalType;
import java.util.Date;

@Entity
@Table(name = "product")
public class Product {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    
    private String name;
    private String description;
    
    @Temporal(TemporalType.DATE)
    private Date date;
    
    private String status;

    // Default constructor is required by Hibernate
    public Product() {}

    // Getters and Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}`
  },
  {
    id: 'client',
    name: 'ClientDemo.java',
    path: 'src/main/java/com/klef/fsad/exam/ClientDemo.java',
    language: 'java',
    icon: <Terminal className="w-4 h-4 text-green-400" />,
    code: `package com.klef.fsad.exam;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.cfg.Configuration;
import java.util.Date;

public class ClientDemo {
    public static void main(String[] args) {
        // 1. Configure Hibernate and build SessionFactory
        Configuration cfg = new Configuration();
        cfg.configure("hibernate.cfg.xml");
        
        SessionFactory sessionFactory = cfg.buildSessionFactory();
        
        System.out.println("Hibernate Session Factory Created Successfully.");
        
        // I. Insert a new record into the database
        int newProductId = insertProduct(sessionFactory);
        
        // II. Update fields such as Name or Status based on the ID
        if (newProductId > 0) {
            updateProduct(sessionFactory, newProductId, "Gaming Laptop Pro", "Out of Stock");
        }
        
        // Close the factory
        sessionFactory.close();
    }
    
    public static int insertProduct(SessionFactory sf) {
        Session session = sf.openSession();
        Transaction tx = session.beginTransaction();
        
        Product product = new Product();
        product.setName("Gaming Laptop");
        product.setDescription("High performance gaming laptop with 16GB RAM and RTX 4060");
        product.setDate(new Date());
        product.setStatus("Available");
        
        // Save the persistent object
        session.save(product);
        tx.commit();
        
        int generatedId = product.getId();
        System.out.println("I. Product inserted successfully with ID: " + generatedId);
        
        session.close();
        return generatedId;
    }
    
    public static void updateProduct(SessionFactory sf, int productId, String newName, String newStatus) {
        Session session = sf.openSession();
        Transaction tx = session.beginTransaction();
        
        // Retrieve the persistent object
        Product product = session.get(Product.class, productId);
        
        if (product != null) {
            System.out.println("Found Product: " + product.getName() + " - " + product.getStatus());
            
            // Update fields
            product.setName(newName);
            product.setStatus(newStatus);
            
            session.update(product);
            tx.commit();
            System.out.println("II. Product with ID " + productId + " updated successfully.");
            System.out.println("Updated Product: " + product.getName() + " - " + product.getStatus());
        } else {
            System.out.println("Product with ID " + productId + " not found.");
        }
        
        session.close();
    }
}`
  },
  {
    id: 'hibernate',
    name: 'hibernate.cfg.xml',
    path: 'src/main/resources/hibernate.cfg.xml',
    language: 'xml',
    icon: <Database className="w-4 h-4 text-orange-400" />,
    code: `<!DOCTYPE hibernate-configuration PUBLIC
        "-//Hibernate/Hibernate Configuration DTD 3.0//EN"
        "http://www.hibernate.org/dtd/hibernate-configuration-3.0.dtd">
        
<hibernate-configuration>
    <session-factory>
        <!-- JDBC Database connection settings -->
        <property name="connection.driver_class">com.mysql.cj.jdbc.Driver</property>
        <property name="connection.url">jdbc:mysql://localhost:3306/fsadexam</property>
        <property name="connection.username">root</property>
        <property name="connection.password">root</property>

        <!-- JDBC connection pool (use the built-in) -->
        <property name="connection.pool_size">1</property>

        <!-- SQL dialect -->
        <property name="dialect">org.hibernate.dialect.MySQL8Dialect</property>

        <!-- Echo all executed SQL to stdout -->
        <property name="show_sql">true</property>
        <property name="format_sql">true</property>

        <!-- Drop and re-create the database schema on startup -->
        <property name="hbm2ddl.auto">update</property>

        <!-- Names the annotated entity class -->
        <mapping class="com.klef.fsad.exam.Product"/>
    </session-factory>
</hibernate-configuration>`
  },
  {
    id: 'pom',
    name: 'pom.xml',
    path: 'pom.xml',
    language: 'xml',
    icon: <FileJson className="w-4 h-4 text-red-400" />,
    code: `<project xmlns="http://maven.apache.org/POM/4.0.0" 
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.klef.fsad</groupId>
    <artifactId>exam</artifactId>
    <version>1.0-SNAPSHOT</version>

    <properties>
        <maven.compiler.source>11</maven.compiler.source>
        <maven.compiler.target>11</maven.compiler.target>
    </properties>

    <dependencies>
        <!-- Hibernate Core -->
        <dependency>
            <groupId>org.hibernate</groupId>
            <artifactId>hibernate-core</artifactId>
            <version>5.6.15.Final</version>
        </dependency>
        
        <!-- MySQL Connector -->
        <dependency>
            <groupId>mysql</groupId>
            <artifactId>mysql-connector-java</artifactId>
            <version>8.0.33</version>
        </dependency>
    </dependencies>
</project>`
  }
];

export default function App() {
  const [activeFileId, setActiveFileId] = useState(files[0].id);
  const [copied, setCopied] = useState(false);

  const activeFile = files.find(f => f.id === activeFileId) || files[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0E1117] text-gray-300 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-gray-800 bg-[#161B22] px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-blue-500" />
            Hibernate Exam Project
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            com.klef.fsad.exam | Database: fsadexam
          </p>
        </div>
        <div className="flex gap-3">
          <div className="px-3 py-1.5 rounded-md bg-blue-500/10 text-blue-400 text-sm font-medium border border-blue-500/20">
            Maven Project
          </div>
          <div className="px-3 py-1.5 rounded-md bg-green-500/10 text-green-400 text-sm font-medium border border-green-500/20">
            Hibernate 5.x
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 border-r border-gray-800 bg-[#161B22] flex flex-col">
          <div className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Project Files
          </div>
          <div className="flex-1 overflow-y-auto py-2">
            {files.map(file => (
              <button
                key={file.id}
                onClick={() => setActiveFileId(file.id)}
                className={"w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors " + (activeFileId === file.id ? "bg-blue-500/10 text-blue-400 border-r-2 border-blue-500" : "text-gray-400 hover:bg-gray-800 hover:text-gray-200")}
              >
                {file.icon}
                <span className="truncate">{file.name}</span>
              </button>
            ))}
          </div>
          
          <div className="p-4 border-t border-gray-800">
            <div className="text-xs text-gray-500 mb-2 font-semibold uppercase">Instructions</div>
            <ul className="text-xs text-gray-400 space-y-2 list-disc pl-4">
              <li>Create a Maven project in your IDE.</li>
              <li>Add the <code>pom.xml</code> dependencies.</li>
              <li>Create database <code>fsadexam</code> in MySQL.</li>
              <li>Run <code>ClientDemo.java</code> to test.</li>
            </ul>
          </div>
        </div>

        {/* Code Editor Area */}
        <div className="flex-1 flex flex-col bg-[#0D1117] overflow-hidden">
          {/* Editor Header */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-gray-800 bg-[#161B22]">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className="text-gray-500">path:</span> {activeFile.path}
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-300 bg-gray-800 hover:bg-gray-700 rounded-md transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
          </div>

          {/* Code Content */}
          <div className="flex-1 overflow-auto">
            <SyntaxHighlighter
              language={activeFile.language}
              style={vscDarkPlus}
              customStyle={{
                margin: 0,
                padding: '1.5rem',
                background: 'transparent',
                fontSize: '14px',
                lineHeight: '1.5',
              }}
              showLineNumbers={true}
              wrapLines={true}
            >
              {activeFile.code}
            </SyntaxHighlighter>
          </div>
        </div>
      </div>
    </div>
  );
}
